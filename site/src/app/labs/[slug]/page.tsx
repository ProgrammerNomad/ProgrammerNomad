import { practice } from "@/lib/practice";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript, BreadcrumbJsonLd } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
import Image from "next/image";
import Link from "next/link";
import { Exercise } from "../Exercise";
import s from "../practice.module.css";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  practice.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  return practice.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const lab = await lookup(props),
    meta = indexPageMetadata(lab.title, lab.summary, "/labs/" + lab.slug);
  return {
    ...meta,
    openGraph: { ...meta.openGraph, images: [lab.photo] },
    twitter: { ...meta.twitter, images: [lab.photo] },
  };
}
export default async function Page(props: Props) {
  const x = await lookup(props),
    url = "/labs/" + x.slug;
  return (
    <Container className={s.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Learning paths", path: "/paths" },
          { name: x.title, path: url },
        ]}
      />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "LearningResource",
          name: x.title,
          description: x.summary,
          url: siteUrl + url,
          image: siteUrl + x.photo,
          learningResourceType: "Interactive exercise",
          inLanguage: "en",
          isAccessibleForFree: true,
          author: {
            "@type": "Person",
            name: "Shiv Singh",
            url: siteUrl + "/about",
          },
        }}
      />
      <Link href="/paths">← Learning paths</Link>
      <header className={s.hero}>
        <div>
          <h1>{x.title}</h1>
          <p>{x.summary}</p>
        </div>
        <figure>
          <Image
            src={x.photo}
            alt={x.alt}
            width={940}
            height={530}
            priority
            sizes="(min-width:900px) 32vw, 96vw"
          />
          <figcaption>
            {x.credit ? (
              <a href={x.credit}>Photo via Unsplash ↗</a>
            ) : (
              <Link href="/field-notes/pangi-lahaul-2026">
                Pangi Valley journal ↗
              </Link>
            )}
          </figcaption>
        </figure>
      </header>
      <Exercise slug={x.slug} />
      <div className={s.notes}>
        <section>
          <h2>Try a second run</h2>
          <p>{x.tryIt}</p>
        </section>
        <section>
          <h2>What to check</h2>
          <p>{x.lesson}</p>
        </section>
      </div>
      <nav className={s.controls}>
        <Link href={"/writing/" + x.guide}>Read the walkthrough ↗</Link>
        <Link href={"/tools/" + x.tool}>Try the companion tool ↗</Link>
        <Link href={"/paths/" + x.path}>Continue the path ↗</Link>
      </nav>
    </Container>
  );
}
