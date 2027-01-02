import { ProjectDemo } from "@/components/work/ProjectDemo";
import { ProjectCheck } from "@/components/work/ProjectCheck";
import { siteUrl } from "@/lib/env";
import repos from "../../../../content/github-repos.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { cache } from "react";
import { getAllEntries } from "@/lib/content/loader";
import { renderMdx } from "@/lib/content/mdx";
import { BreadcrumbJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { entryMetadata } from "@/lib/seo/metadata";
import type { WorkFrontmatter } from "@/lib/validation/schemas";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProjectVisual } from "@/components/work/ProjectVisual";
import { CapabilityDiagram } from "@/components/work/CapabilityDiagram";
import { projectDiagrams } from "@/lib/content/project-diagrams";
import { Prose } from "@/components/ui/Prose";
import { TableOfContents } from "@/components/writing/PostExtras";
import { extractTocFromMdx } from "@/lib/content/toc";
import { RailwayArchitecture } from "@/components/work/RailwayArchitecture";

const projects = cache(() => getAllEntries<WorkFrontmatter>("work"));
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = (await projects()).find((e) => e.frontmatter.slug === slug);
  if (!entry?.frontmatter.published || entry.frontmatter.detailPage === false) {
    return {};
  }
  return entryMetadata(entry.frontmatter, "/work");
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = (await projects()).find((e) => e.frontmatter.slug === slug);
  if (!entry?.frontmatter.published || entry.frontmatter.detailPage === false) {
    notFound();
  }

  const content = await renderMdx(entry.body);
  const fm = entry.frontmatter;
  const repo = repos.find(
    (r) => r.url.toLowerCase() === fm.repoUrl.toLowerCase(),
  );
  const related = (await projects())
    .filter(
      (e) =>
        e.frontmatter.slug !== slug &&
        (e.frontmatter.categories.some((c) => fm.categories.includes(c)) ||
          e.frontmatter.tech.some((t) => fm.tech.includes(t)) ||
          (!fm.tech.length && e.frontmatter.directoryOnly)),
    )
    .slice(0, 3);

  return (
    <Container
      className="py-16 md:py-24 [overflow-wrap:anywhere]"
      data-section="work"
    >
      <Breadcrumbs
        items={[{ label: "Projects", href: "/work" }, { label: fm.title }]}
      />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: fm.title,
          description: fm.summary,
          codeRepository: fm.repoUnavailable ? undefined : fm.repoUrl,
          keywords: fm.tech.join(", "),
          url: siteUrl + "/work/" + fm.slug,
        }}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/work" },
          { name: fm.title, path: `/work/${fm.slug}` },
        ]}
      />
      <div className="project-opening">
        <div>
          <MetaLabel>{fm.categories.join(" · ") || "Project notes"}</MetaLabel>
          <h1 className="mt-4 font-display text-4xl font-semibold md:text-5xl">
            {fm.title}
          </h1>
          <p className="mt-4 max-w-prose text-lg text-paper/70">{fm.summary}</p>
          <div className="mt-6 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-widest">
            {fm.repoUnavailable ? (
              <span>Public repository unavailable</span>
            ) : (
              <Link
                href={fm.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lime hover:underline"
              >
                GitHub →
              </Link>
            )}
            {fm.demoUrl ? (
              <Link
                href={fm.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper/80 hover:text-lime"
              >
                {fm.demoUrl.includes("github.com")
                  ? "Documentation ↗"
                  : "Live demo ↗"}
              </Link>
            ) : null}
          </div>
          <p className="atlas-meta mt-8">{fm.tech.join(" / ")}</p>
        </div>
        {fm.directoryOnly && repo ? (
          <div className="border border-paper/20 p-6 md:p-8 bg-elevated/50">
            <p className="atlas-meta mb-6">Repository / GitHub</p>
            <dl>
              {[
                ["Owner", "ProgrammerNomad"],
                ["Repository", repo.name],
                ["Language", repo.language || "Unspecified"],
                ["License", repo.license || "Unconfirmed"],
              ].map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between gap-4 py-3 border-t border-paper/15 text-sm"
                >
                  <dt className="text-paper/70">{key}</dt>
                  <dd className="font-mono text-right">{value}</dd>
                </div>
              ))}
            </dl>
            <Link className="atlas-button mt-6" href="/work#repositories">
              All repositories ↗
            </Link>
          </div>
        ) : (
          <ProjectVisual entry={fm} />
        )}
      </div>
      {slug === "indian-railway-station-search" ? (
        <RailwayArchitecture />
      ) : (
        projectDiagrams[slug] && (
          <CapabilityDiagram nodes={projectDiagrams[slug]} />
        )
      )}
      <ProjectDemo slug={slug}/>
      <ProjectCheck slug={slug} />
      <div className="article-columns mt-16">
        <aside>
          <TableOfContents items={extractTocFromMdx(entry.body)} />
        </aside>
        <Prose>{content}</Prose>
      </div>
      {related.length > 0 && (
        <section className="editorial-section mt-16">
          <div className="section-topline">
            <div>
              <p className="atlas-meta">Continue through the lab</p>
              <h2>More to explore.</h2>
            </div>
            <Link href="/work" className="atlas-button">
              All projects ↗
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map(({ frontmatter: r }) => (
              <Link
                className="dispatch-link"
                key={r.slug}
                href={r.detailPage ? `/work/${r.slug}` : r.repoUrl}
              >
                <p className="atlas-meta">{r.tech.join(" / ")}</p>
                <h3>{r.title} ↗</h3>
                <p className="text-paper/65 text-sm">{r.summary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </Container>
  );
}
