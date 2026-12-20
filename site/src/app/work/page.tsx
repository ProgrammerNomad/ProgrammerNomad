import { Container } from "@/components/ui/Container";
import { RepositoryIndex } from "@/components/work/RepositoryIndex";
import repos from "../../../content/github-repos.json";
import { AtlasHeading } from "@/components/ui/AtlasHeading";
import { WorkFilterGrid } from "@/components/work/WorkFilterGrid";
import { getAllEntries } from "@/lib/content/loader";
import { indexPageMetadata } from "@/lib/seo/metadata";
import type { WorkFrontmatter } from "@/lib/validation/schemas";

export const metadata = indexPageMetadata(
  "Open-Source Projects by Nomad Programmer (Shiv Singh)",
  "Open-source projects by Shiv Singh - Laravel, Python, TypeScript, IoT, and more.",
  "/work",
);

export const dynamic = "force-dynamic";

export default async function WorkIndexPage() {
  const all = await getAllEntries<WorkFrontmatter>("work");
  const entries = all.filter((e) => !e.frontmatter.directoryOnly);
  const byUrl = new Map(
    all
      .filter((e) => e.frontmatter.detailPage)
      .map(({ frontmatter: f }) => [f.repoUrl.toLowerCase(), f]),
  );
  const directory = repos.flatMap((repo) => {
    const page = byUrl.get(repo.url.toLowerCase());
    if (!page) return [];
    return {
      ...repo,
      slug: page.slug,
      description: page.summary || repo.description,
    };
  });
  const featuredOrder = [
    "shiprocket-woo-shipping",
    "indian-railway-station-search",
    "likhaeditor",
  ];
  const ordered = [...entries].sort((a, b) => {
    const rank = (slug: string) =>
      featuredOrder.includes(slug)
        ? featuredOrder.indexOf(slug)
        : featuredOrder.length;
    return rank(a.frontmatter.slug) - rank(b.frontmatter.slug);
  });

  return (
    <Container className="py-16 md:py-24" data-section="work">
      <AtlasHeading
        index="01"
        eyebrow="Engineering / Open source"
        title="The software lab."
        description="Tools, libraries, and experiments. Explore what they do, how they fit together, and the source behind them."
      >
        <p className="atlas-meta mt-8">
          {entries.length} selected projects / Web · Mobile · IoT
        </p>
        {directory.length > 0 && (
          <a href="#repositories" className="atlas-button mt-5">
            Browse all {directory.length} GitHub repositories ↓
          </a>
        )}
      </AtlasHeading>
      {entries.length > 0 && (
        <div className="mt-12">
          <WorkFilterGrid entries={ordered.map((e) => e.frontmatter)} />
        </div>
      )}
      {directory.length ? (
        <RepositoryIndex repos={directory} />
      ) : (
        <p className="mt-12" role="status">
          No verified public projects are available right now. Please check back
          shortly.
        </p>
      )}
    </Container>
  );
}
