import { vi, expect, it } from "vitest";
import repos from "../../../content/github-repos.json";
import type { WorkFrontmatter } from "../validation/schemas";
import { getAllEntries } from "./loader";

it("gives every listed repository one published MDX detail page", async () => {
  const entries = await getAllEntries<WorkFrontmatter>("work");
  const slugs = new Set(entries.map((e) => e.frontmatter.slug));
  expect(entries).toHaveLength(repos.length);
  expect(slugs.size).toBe(entries.length);
  for (const repo of repos) {
    const pages = entries.filter(
      ({ frontmatter: f }) =>
        f.detailPage &&
        !f.repoUnavailable &&
        f.repoUrl.toLowerCase() === repo.url.toLowerCase(),
    );
    expect(pages, repo.name).toHaveLength(1);
    expect(pages[0].body.trim(), repo.name).toBeTruthy();
    for (const [, slug] of pages[0].body.matchAll(
      /\]\(\/work\/([a-z0-9-]+)\)/g,
    ))
      expect(slugs.has(slug), slug).toBe(true);
  }
});

vi.mock("./visibility", async () => {
  const { default: catalog } =
    await import("../../../content/github-repos.json");
  return {
    visibleUrls: async () => new Set(catalog.map((r) => r.url.toLowerCase())),
  };
});
