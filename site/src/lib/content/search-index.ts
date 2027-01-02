import archive from "../../../content/youtube/catalog.json";
import { DEFAULT_YOUTUBE_CHANNEL_ID } from "@/lib/seo/site-config";
import { practice } from "@/lib/practice";
import { paths } from "@/lib/paths";
import { getAllEntries } from "./loader";
import { isFieldGuide } from "./field-guides";
import { getTravelDestinations } from "@/lib/travel/merge-places";
import { tools } from "@/lib/tools";
import { PRIMARY_NAV } from "@/lib/navigation";
import type { WorkFrontmatter } from "@/lib/validation/schemas";
import type { SearchRecord } from "@/lib/search";

export async function getSearchIndex(): Promise<SearchRecord[]> {
  const [travel, writing, destinations] = await Promise.all([
    getAllEntries("field-notes"),
    getAllEntries("writing"),
    getTravelDestinations(),
  ]);
  return [
    {
      title: "Learning paths",
      kind: "Pages",
      href: "/paths",
      summary: "Practice offline coding, motorcycle planning and open source",
      tags: ["Learning"],
    },
    {
      title: "Offline development research",
      kind: "Pages",
      href: "/research",
      summary: "Compression results and field test protocols",
      tags: ["Research"],
    },
    ...practice.map((p) => ({
      title: p.title, href: "/labs/" + p.slug, summary: p.summary,
      kind: "Guides", tags: ["Interactive", "Practice"],
    })),
    ...paths.map((p) => ({
      title: p.title,
      href: "/paths/" + p.slug,
      kind: "Pages",
      summary: p.summary,
      tags: ["Learning path"],
    })),
    ...((process.env.YOUTUBE_CHANNEL_ID?.trim() ||
      DEFAULT_YOUTUBE_CHANNEL_ID) === DEFAULT_YOUTUBE_CHANNEL_ID
      ? archive.videos
      : []
    ).map((v) => ({
      title: v.title,
      kind: "Videos",
      href: "/videos/" + v.id,
      summary: v.description.slice(0, 130),
      tags: ["Video"],
    })),
    ...tools.map((t) => ({
      title: t.title,
      href: "/tools/" + t.slug,
      kind: "Pages",
      summary: t.summary,
      tags: ["Tools"],
    })),
    ...PRIMARY_NAV.map((page) => ({
      title: page.label,
      href: page.href,
      kind: "Pages",
      summary: "Explore Nomad Programmer",
      tags: [],
    })),
    ...travel.map(({ frontmatter: f }) => ({
      title: f.title,
      href: `/field-notes/${f.slug}`,
      kind: isFieldGuide(f) ? "Guides" : "Journeys",
      summary: f.summary,
      tags: f.tags,
    })),
    ...writing.map(({ frontmatter: f }) => ({
      title: f.title,
      href: `/writing/${f.slug}`,
      kind: "Writing",
      summary: f.summary,
      tags: f.tags,
    })),
    ...destinations.map((d) => ({
      title: d.label,
      href: `/field-notes?place=${encodeURIComponent(d.id)}#atlas`,
      kind: "Destinations",
      summary: `${d.stories.length} published ${d.stories.length === 1 ? "story" : "stories"}`,
      tags: [],
    })),
  ];
}

export async function projectSearchRecords(): Promise<SearchRecord[]> {
  const entries = await getAllEntries<WorkFrontmatter>("work");
  return entries.map(({ frontmatter: f }) => ({
    title: f.title,
    href: f.detailPage ? "/work/" + f.slug : f.repoUrl,
    kind: "Projects",
    summary: f.summary,
    tags: f.tech,
  }));
}
