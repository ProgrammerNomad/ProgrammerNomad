import type { Metadata } from "next";
import { shouldAllowIndexing, siteUrl } from "@/lib/env";
import {
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_DESCRIPTION,
  TWITTER_HANDLE,
} from "@/lib/seo/site-config";
import type { BaseFrontmatter } from "@/lib/validation/schemas";

const defaultRobots = (): Metadata["robots"] =>
  shouldAllowIndexing()
    ? { index: true, follow: true }
    : { index: false, follow: false };

const twitterDefaults = {
  card: "summary_large_image" as const,
  site: TWITTER_HANDLE,
  creator: TWITTER_HANDLE,
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nomad Programmer | Coding While Traveling with Shiv Singh",
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  robots: defaultRobots(),
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: "Nomad Programmer | Coding While Traveling with Shiv Singh",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    ...twitterDefaults,
    title: "Nomad Programmer - Shiv Singh",
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
};

export function indexPageMetadata(
  title: string,
  description: string,
  path: string,
): Metadata {
  const image =
    path.startsWith("/tools/") || path.startsWith("/paths/")
      ? "/share" + path
      : DEFAULT_OG_IMAGE;
  const canonical = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    robots: defaultRobots(),
    openGraph: {
      title,
      description,
      url: canonical,
      images: [image],
    },
    twitter: {
      ...twitterDefaults,
      title,
      description,
      images: [image],
    },
  };
}

export function entryMetadata(
  entry: BaseFrontmatter,
  pathPrefix: string,
): Metadata {
  const canonical = `${pathPrefix}/${entry.slug}`;
  const og =
    pathPrefix === "/work"
      ? "/share" + canonical
      : (entry.ogImage ??
        (entry.cover && !entry.cover.endsWith(".svg")
          ? entry.cover
          : DEFAULT_OG_IMAGE));
  return {
    title: entry.title,
    description: entry.summary,
    alternates: { canonical },
    robots: defaultRobots(),
    openGraph: {
      type: "article",
      publishedTime: entry.date,
      modifiedTime: entry.updatedAt ?? entry.date,
      authors: [siteUrl + "/about"],
      title: entry.title,
      description: entry.summary,
      url: canonical,
      images: [og],
    },
    twitter: {
      ...twitterDefaults,
      title: entry.title,
      description: entry.summary,
      images: [og],
    },
  };
}
