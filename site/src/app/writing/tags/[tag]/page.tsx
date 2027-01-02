import { WritingCards } from "@/components/writing/WritingCards";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { getAllTags, getEntriesByTag } from "@/lib/content/loader";
import { matchTagFromParam, tagToParam } from "@/lib/content/tags";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { indexPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag: param } = await params;
  const tag = matchTagFromParam(param, await getAllTags("writing"));
  if (!tag) return {};
  return indexPageMetadata(
    `${tag} - Writing`,
    `Explore Nomad Programmer articles and practical guides tagged ${tag}.`,
    `/writing/tags/${tagToParam(tag)}`,
  );
}

export async function generateStaticParams() {
  const tags = await getAllTags("writing");
  return tags.map((tag) => ({ tag: tagToParam(tag) }));
}

export default async function WritingTagPage({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const { tag: tagParam } = await params;
  const allTags = await getAllTags("writing");
  const tag = matchTagFromParam(tagParam, allTags);
  if (!tag) notFound();

  const entries = await getEntriesByTag("writing", tag);
  const hub: Record<string, string[]> = {
    mobile: [
      "Test a phone over USB before debugging app sync.",
      "android-usb-debugging",
      "Android USB debugging assistant",
    ],
    git: [
      "Create a branch or bundle before working offline.",
      "git-command-builder",
      "Git command builder for offline work",
    ],
    engineering: [
      "Start with a disconnected rehearsal, then measure what failed.",
      "coding-readiness-planner",
      "Travel coding readiness planner",
    ],
    travel: [
      "Turn a route into a power and data plan.",
      "trip-lab",
      "Trip Lab",
    ],
    devops: [
      "Check when scheduled jobs run while you are away.",
      "cron-expression-builder",
      "Cron expression builder",
    ],
    ai: [
      "Budget model weights before testing a local model.",
      "local-ai-memory-calculator",
      "Local AI memory calculator",
    ],
    docker: [
      "Prepare the service definition before downloading images.",
      "docker-compose-generator",
      "Docker Compose generator",
    ],
    databases: [
      "Read a query before checking its results.",
      "sql-formatter",
      "SQL formatter for SQLite and MySQL",
    ],
    gear: [
      "Compare storage capacity with energy delivered to your laptop.",
      "power-bank-calculator",
      "Power bank laptop calculator",
    ],
    python: [
      "Validate a sample file before importing it.",
      "csv-validator",
      "CSV data quality checker",
    ],
    javascript: [
      "Inspect the shapes returned by your API.",
      "json-to-typescript",
      "JSON to TypeScript interface generator",
    ],
  };
  const tip = hub[tagToParam(tag)];
  const pair: Record<string, [string, string, string]> = {
    "data-engineering": [
      "csv-validator",
      "Check a CSV before importing it",
      "developer-open-source",
    ],
    docker: [
      "docker-compose-generator",
      "Prepare a local service",
      "offline-development",
    ],
    flutter: [
      "android-usb-debugging",
      "Test the device connection",
      "offline-development",
    ],
    ai: [
      "local-ai-memory-calculator",
      "Check whether the model fits",
      "offline-development",
    ],
    "game-development": [
      "offline-development-simulator",
      "Rehearse building the game offline",
      "offline-development",
    ],
    wordpress: [
      "api-response-visualizer",
      "Compare API status codes",
      "developer-open-source",
    ],
    java: [
      "offline-environment-generator",
      "Prepare supporting tools",
      "offline-development",
    ],
    photography: [
      "regex-playground",
      "Match dates in photo filenames",
      "motorcycle-remote-work",
    ],
    web: [
      "json-tree-explorer",
      "Trace the response structure",
      "developer-open-source",
    ],
  };
  const more = pair[tagToParam(tag)];

  return (
    <Container className="py-16 md:py-24">
      <Breadcrumbs
        items={[{ label: "Writing", href: "/writing" }, { label: tag }]}
      />
      <MetaLabel>WRITING / TAG</MetaLabel>
      <h1 className="mt-4 font-display text-4xl text-paper">{tag}</h1>
      <p className="mt-5 max-w-prose">
        {tip?.[0] ?? entries[0]?.frontmatter.summary}
      </p>
      <p className="mt-4 text-lime">
        <Link href="/writing#developer-labs">Browse exercises</Link> ·{" "}
        <Link href={tip ? "/tools/" + tip[1] : "/tools"}>
          {tip?.[2] ?? "Try a tool"}
        </Link>
      </p>
      {more && (
        <div className="mt-6 flex flex-wrap gap-4 text-lime underline">
          <Link href={"/tools/" + more[0]}>{more[1]}</Link>
          <Link href={"/paths/" + more[2]}>Follow the learning path ↗</Link>
        </div>
      )}
      <div className="mt-12">
        <WritingCards entries={entries} />
      </div>
      <Link
        href="/writing"
        className="mt-12 inline-block font-mono text-xs uppercase tracking-widest text-lime"
      >
        ← All writing
      </Link>
    </Container>
  );
}
