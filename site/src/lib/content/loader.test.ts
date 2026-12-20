import { vi, describe, expect, it } from "vitest";
import { getAllEntries, getPublishedSlugs } from "./loader";

describe("content loader", () => {
  it("excludes draft work from published lists", async () => {
    const slugs = await getPublishedSlugs("work");
    expect(slugs).not.toContain("domain-data-platform");
    expect(slugs).not.toContain("infrastructure-automation");
    expect(slugs).not.toContain("jodkit");
    expect(slugs).toContain("laracorekit");
  });

  it("getAllEntries returns only published by default", async () => {
    const entries = await getAllEntries("work");
    expect(entries.every((e) => e.frontmatter.published)).toBe(true);
  });
});

vi.mock("./visibility", async () => {
  const { default: catalog } =
    await import("../../../content/github-repos.json");
  return {
    visibleUrls: async () => new Set(catalog.map((r) => r.url.toLowerCase())),
  };
});
