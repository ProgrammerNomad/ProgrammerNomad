import { afterEach, describe, expect, it, vi } from "vitest";
import {
  fetchChannelVideos,
  fetchVideoById,
  getVideoLibrary,
  getChannelId,
  parseEntries,
} from "./rss";

describe("getChannelId", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("falls back to the public Nomad Programmer channel id", () => {
    vi.stubEnv("YOUTUBE_CHANNEL_ID", "");
    expect(getChannelId()).toBe("UCqXCwumTq46dgibfTwrJkGQ");
  });

  it("prefers YOUTUBE_CHANNEL_ID when set", () => {
    vi.stubEnv("YOUTUBE_CHANNEL_ID", " UCcustom123 ");
    expect(getChannelId()).toBe("UCcustom123");
  });
});

describe("fetchChannelVideos", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("uses the Data API when RSS returns a non-OK response", async () => {
    vi.stubEnv("YOUTUBE_API_KEY", "test-key");
    vi.stubEnv("YOUTUBE_CHANNEL_ID", "UCqXCwumTq46dgibfTwrJkGQ");

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response("", { status: 404 }))
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            items: [
              {
                contentDetails: {
                  relatedPlaylists: { uploads: "UUuploads123" },
                },
              },
            ],
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            items: [
              {
                snippet: {
                  resourceId: { videoId: "abc123" },
                  title: "Test film",
                  description: "Desc",
                  publishedAt: "2026-01-01T00:00:00Z",
                  thumbnails: {
                    high: {
                      url: "https://i.ytimg.com/vi/abc123/hqdefault.jpg",
                    },
                  },
                },
              },
            ],
          }),
          { status: 200 },
        ),
      );

    vi.stubGlobal("fetch", fetchMock);

    const videos = await fetchChannelVideos(5);
    expect(videos).toHaveLength(1);
    expect(videos[0].id).toBe("abc123");
    expect(videos[0].title).toBe("Test film");
  });

  it("retains reviewed channel metadata when both live sources are unavailable", async () => {
    vi.stubEnv("YOUTUBE_CHANNEL_ID", "");
    vi.stubEnv("YOUTUBE_API_KEY", "");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 503 })),
    );
    vi.spyOn(console, "warn").mockImplementation(() => {});
    const videos = await fetchChannelVideos(3);
    expect(videos).toHaveLength(3);
    expect(Date.parse(videos[0].publishedAt)).toBeGreaterThanOrEqual(
      Date.parse(videos[1].publishedAt),
    );
    const archived = await fetchVideoById("_1fNg8dxLWc");
    expect(archived?.title).toContain("Ransi");
  });

  it("keeps verified archive pages when newer films replace them in the feed", async () => {
    vi.stubEnv("YOUTUBE_CHANNEL_ID", "");
    const feed =
      "<feed><entry><id>yt:video:newVideo123</id><title>New</title><published>2027-01-01</published></entry></feed>";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(feed)),
    );
    const ids = (await getVideoLibrary()).map((v) => v.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toContain("newVideo123");
    for (const id of [
      "jLPh3DCiqkI",
      "Oz65gpUq9q0",
      "-Vpb8nXS4NI",
      "XfjmAVBLyVA",
      "jn2OLn_xonc",
      "DZH0tjZxetg",
      "qMyDSgP3hWU",
      "9izcxPhPw6U",
      "Wni1tt9tVcU",
      "NvNR-hbgaSU",
      "-wTR2MjyZ1g",
      "ckPfzp1RMuQ",
    ]) {
      expect(ids).toContain(id);
      expect((await fetchVideoById(id))?.id).toBe(id);
    }
  });

  it("does not substitute the default channel's archive for another channel", async () => {
    vi.stubEnv("YOUTUBE_CHANNEL_ID", "UCdifferentChannel");
    vi.stubEnv("YOUTUBE_API_KEY", "");
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("", { status: 503 })),
    );
    vi.spyOn(console, "warn").mockImplementation(() => {});
    expect(await fetchChannelVideos()).toEqual([]);
  });
});

describe("parseEntries", () => {
  it("uses plain hyphens in incoming video text", () => {
    const [video] = parseEntries(
      `<entry><id>yt:video:xyz</id><title>A ${String.fromCodePoint(8212)} B</title><summary>1${String.fromCodePoint(8211)}2</summary></entry>`,
    );
    expect(video.title).toBe("A - B");
    expect(video.description).toBe("1-2");
  });
  it("parses atom entries", () => {
    const [video] = parseEntries(
      "<entry><id>yt:video:xyz</id><title>Hello</title><published>2026-02-01</published></entry>",
    );
    expect(video.id).toBe("xyz");
    expect(video.title).toBe("Hello");
  });
});
