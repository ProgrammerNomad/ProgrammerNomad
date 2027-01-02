import { paths } from "@/lib/paths";
import { WritingCards } from "@/components/writing/WritingCards";
import { WRITING_PAGE_SIZE } from "@/lib/utils";
import {
  PaginationLinks,
  paginateEntries,
} from "@/components/content/EntryList";
import { Container } from "@/components/ui/Container";
import { getAllEntries } from "@/lib/content/loader";
import Link from "next/link";
import { AtlasHeading } from "@/components/ui/AtlasHeading";
import { isFieldGuide } from "@/lib/content/field-guides";

import { indexPageMetadata } from "@/lib/seo/metadata";
import styles from "./paths.module.css";

const exercises = [
  [
    "JavaScript",
    "Fix a midnight train bug",
    "/writing/commuter-coding-exercise",
  ],
  ["C# / .NET", "Build a trip log", "/field-notes/offline-dotnet-travel-log"],
  ["SQLite", "Save a country selection", "/writing/countrykit-offline-sqlite"],
  ["Web APIs", "Keep a draft offline", "/writing/offline-mobile-trip-notes"],
] as const;

export const metadata = indexPageMetadata(
  "Developer Tutorials and Travel Stories",
  "Interactive travel stories, open-source projects and engineering notes from Shiv Singh, with photographs from the Indian Himalayas.",
  "/writing",
);

export default async function WritingIndexPage() {
  const entries = await getAllEntries("writing");
  const labs = entries.filter(({ body }) =>
    /<(DeveloperLab|Workshop) /.test(body),
  );
  const pageEntries = paginateEntries(entries, 1, WRITING_PAGE_SIZE);
  const guides = (await getAllEntries("field-notes")).filter((e) =>
    isFieldGuide(e.frontmatter),
  );

  return (
    <Container className="py-16 md:py-24">
      <AtlasHeading
        index="03"
        eyebrow="The notebook / Ideas in writing"
        title="Thinking out loud."
        description="Engineering notes, architecture decisions, and practical knowledge from life between the keyboard and the road."
      />
      <p className="mt-6 text-lime">
        <a href="/writing/feed.xml">RSS feed</a> ·{" "}
        <Link href="/tools">Open the toolkit ↗</Link>
      </p>
      <nav
        className="flex flex-wrap gap-4 my-6 text-sm text-lime underline"
        aria-label="Learning paths"
      >
        <Link href="/paths">All learning paths ↗</Link>
        <Link href="/research">Research and data ↗</Link>
        {paths.map((p) => (
          <Link key={p.slug} href={"/paths/" + p.slug}>
            {p.title} ↗
          </Link>
        ))}
      </nav>
      <nav className={styles.paths} aria-label="Choose a reading path">
        <div className={styles.intro}>
          <span className="atlas-meta">03.1 / Code exercises</span>
          <h2>Pick a branch.</h2>
          <div>
            <a href="#engineering-notes">All articles ↓</a>
            <a href="#developer-labs">Interactive labs ↓</a>
            <a href="#practical-guides">Field guides ↓</a>
          </div>
        </div>
        <div className={styles.tree}>
          <svg
            viewBox="0 0 80 240"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path pathLength="1" d="M12 0V240" />
            <path
              pathLength="1"
              d="M12 30C12 62 42 48 42 90V150C42 190 12 178 12 210"
            />
            <path
              pathLength="1"
              d="M42 90C42 118 68 108 68 150S42 182 42 216V240"
            />
          </svg>
          {exercises.map(([language, title, href]) => (
            <Link key={href} href={href}>
              <span>{language}</span>
              <strong>{title}</strong>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </nav>
      <div id="engineering-notes" className="mt-12 scroll-mt-24">
        <p className="atlas-meta mb-6">{entries.length} articles</p>
        <WritingCards entries={pageEntries} />
        <PaginationLinks
          basePath="/writing"
          pageSize={WRITING_PAGE_SIZE}
          itemCount={entries.length}
          currentPage={1}
        />
        <nav className="topic-links" aria-label="Writing topics">
          {[...new Set(entries.flatMap((e) => e.frontmatter.tags))].map(
            (tag) => (
              <Link
                key={tag}
                href={`/writing/tags/${tag.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {tag} ↗
              </Link>
            ),
          )}
        </nav>
      </div>
      <section id="developer-labs" className="mt-16 scroll-mt-24">
        <h2 className="font-display text-3xl mb-6">Interactive labs</h2>
        <div className="grid gap-x-10 md:grid-cols-2">
          {labs.map(({ frontmatter: f }, i) => (
            <Link
              key={f.slug}
              href={"/writing/" + f.slug}
              className="flex items-baseline gap-4 border-t border-paper/20 py-5 hover:text-lime"
            >
              <span className="font-mono text-sm text-lime">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{f.title} ↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section
        id="practical-guides"
        className="editorial-section mt-16 scroll-mt-24"
      >
        <div className="section-topline">
          <div>
            <p className="atlas-meta">Practical knowledge / Out in the field</p>
            <h2>
              Keep building.
              <br />
              Wherever you are.
            </h2>
          </div>
          <Link className="atlas-button" href="/field-notes#field-guides">
            All field guides ↗
          </Link>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {guides.map(({ frontmatter: f }) => (
            <Link
              key={f.slug}
              href={`/field-notes/${f.slug}`}
              className="dispatch-link"
            >
              <span className="atlas-meta">Field guide</span>
              <h3>{f.title} ↗</h3>
              <p className="text-sm text-paper/65 leading-relaxed">
                {f.summary}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </Container>
  );
}
