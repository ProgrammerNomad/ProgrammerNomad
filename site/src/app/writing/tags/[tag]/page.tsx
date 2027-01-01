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

  return (
    <Container className="py-16 md:py-24">
      <Breadcrumbs
        items={[{ label: "Writing", href: "/writing" }, { label: tag }]}
      />
      <MetaLabel>WRITING / TAG</MetaLabel>
      <h1 className="mt-4 font-display text-4xl text-paper">{tag}</h1>
      <p className="mt-5 max-w-prose">{entries[0]?.frontmatter.summary}</p>
      <p className="mt-4 text-lime">
        <Link href="/writing#developer-labs">Browse exercises</Link> ·{" "}
        <Link href="/tools">Try a tool</Link>
      </p>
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
