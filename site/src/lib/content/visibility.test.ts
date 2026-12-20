import { afterEach, expect, it, vi } from "vitest";
import { visibleUrls } from "./visibility";
import { getAllEntries, getEntryBySlug } from "./loader";
import { fetchOriginals } from "./github.mjs";

const repo = {
  id: 1,
  name: "LaraCoreKit",
  owner: { login: "ProgrammerNomad" },
  html_url: "https://github.com/ProgrammerNomad/LaraCoreKit",
  private: false,
  visibility: "public",
  fork: false,
};
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  Reflect.deleteProperty(globalThis, "nomadVisibility");
});
it("rejects forks, non-owners, ambiguous visibility and standalone test names", async () => {
  const names = [
    "jekyll-test",
    "greeznet_be_test",
    "test",
    "test-next--for-aryan",
    "nomad-progragrammer-test-npm",
    "strapi-test",
  ];
  const rows = [
    repo,
    { ...repo, id: 2, fork: true },
    { ...repo, id: 3, owner: { login: "Other" } },
    { ...repo, id: 4, private: true },
    { ...repo, id: 5, visibility: "private" },
    ...names.map((name, i) => ({
      ...repo,
      id: 6 + i,
      name,
      html_url: "https://github.com/ProgrammerNomad/" + name,
    })),
  ];
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => Response.json(rows)),
  );
  expect((await fetchOriginals()).map((r) => r.name)).toEqual(["LaraCoreKit"]);
});
it("rechecks a previously visible MDX entry after five minutes and hides it on both reads", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  const request = vi
    .fn()
    .mockResolvedValueOnce(Response.json([repo]))
    .mockResolvedValueOnce(Response.json([]));
  vi.stubGlobal("fetch", request);
  expect(await getEntryBySlug("work", "laracorekit")).toBeTruthy();
  expect(await getAllEntries("work")).toHaveLength(1);
  expect(request).toHaveBeenCalledTimes(1);
  vi.setSystemTime(Date.now() + 300001);
  expect(await getEntryBySlug("work", "laracorekit")).toBeNull();
  expect(await getAllEntries("work")).toHaveLength(0);
  expect(request).toHaveBeenCalledTimes(2);
});
it("never falls back to a stale list if a later GitHub page fails", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce(Response.json([repo]))
      .mockResolvedValueOnce(Response.json(Array(100).fill(repo)))
      .mockResolvedValueOnce(new Response(null, { status: 503 })),
  );
  expect((await visibleUrls()).size).toBe(1);
  vi.setSystemTime(Date.now() + 300001);
  expect((await visibleUrls()).size).toBe(0);
});
