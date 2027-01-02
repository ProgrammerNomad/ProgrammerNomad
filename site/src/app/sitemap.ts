import { practice } from "@/lib/practice";
import { paths } from "@/lib/paths";
import { tools } from "@/lib/tools";
import { totalPages, WRITING_PAGE_SIZE } from "@/lib/utils";
import type { MetadataRoute } from "next";
import { getAllEntries } from "@/lib/content/loader";
import { tagToParam } from "@/lib/content/tags";
import { shouldAllowIndexing, siteUrl } from "@/lib/env";
import { getVideoLibrary } from "@/lib/youtube/rss";
import type { WorkFrontmatter } from "@/lib/validation/schemas";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!shouldAllowIndexing()) return [];

  const staticPaths = [
    "",
    "/research",
    "/paths",
    ...practice.map((x) => "/labs/" + x.slug),
    "/tools",
    ...paths.map((p) => "/paths/" + p.slug),
    ...tools.map((t) => "/tools/" + t.slug),
    "/work",
    "/writing",
    "/field-notes",
    "/videos",
    "/gear",
    "/about",
    "/contact",
  ];

  const staticRoutes: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${siteUrl}${path}`,
  }));

  const collections = ["work", "writing", "field-notes"] as const;
  let noteCount = 0;
  const entryRoutes: MetadataRoute.Sitemap = [];

  for (const collection of collections) {
    const entries = await getAllEntries(collection);
    if (collection === "field-notes") noteCount = entries.length;
    for (const entry of entries) {
      if (collection === "work") {
        const fm = entry.frontmatter as WorkFrontmatter;
        if (fm.detailPage === false) continue;
      }
      entryRoutes.push({
        url: `${siteUrl}/${collection}/${entry.frontmatter.slug}`,
        lastModified: new Date(
          entry.frontmatter.updatedAt ?? entry.frontmatter.date,
        ),
      });
    }
  }

  const writing = await getAllEntries("writing");

  for (let page = 2; page <= totalPages(noteCount); page++) {
    entryRoutes.push({ url: siteUrl + "/field-notes/page/" + page });
  }
  for (
    let page = 2;
    page <= totalPages(writing.length, WRITING_PAGE_SIZE);
    page++
  ) {
    entryRoutes.push({ url: siteUrl + "/writing/page/" + page });
  }
  const tagRoutes: MetadataRoute.Sitemap = [
    ...new Set(writing.flatMap((w) => w.frontmatter.tags)),
  ].map((tag) => ({
    url: `${siteUrl}/writing/tags/${tagToParam(tag)}`,
  }));

  const videos = await getVideoLibrary();
  const videoRoutes: MetadataRoute.Sitemap = videos.map((v) => ({
    url: `${siteUrl}/videos/${v.id}`,
    lastModified: v.publishedAt ? new Date(v.publishedAt) : undefined,
  }));

  return [...staticRoutes, ...entryRoutes, ...tagRoutes, ...videoRoutes];
}
