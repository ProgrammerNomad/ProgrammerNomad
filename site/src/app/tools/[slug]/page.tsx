import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { BreadcrumbJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { siteUrl } from "@/lib/env";
import { tools } from "@/lib/tools";
import Workbench from "../Workbench";
import css from "../tools.module.css";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => tools.map(({ slug }) => ({ slug }));
async function lookup({ params }: Props) {
  const { slug } = await params;
  return tools.find((t) => t.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const t = await lookup(props);
  return indexPageMetadata(t.title, t.summary, "/tools/" + t.slug);
}
export default async function Tool(props: Props) {
  const t = await lookup(props),
    path = "/tools/" + t.slug;
  return (
    <Container className={css.shell}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Tools", path: "/tools" },
          { name: t.title, path },
        ]}
      />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: t.title,
          description: t.summary,
          url: siteUrl + path,
          operatingSystem: "Any",
          applicationCategory: "UtilitiesApplication",
          isAccessibleForFree: true,
        }}
      />
      <Link href="/tools">← All tools</Link>
      <h1>{t.title}</h1>
      <p>{t.summary}</p>
      <div className={css.layout}>
        <Workbench slug={t.slug} />
        <aside>
          <span>01 / Try it</span>
          <p>{t.example}</p>
          <span>02 / Method</span>
          <p>{t.method}</p>
          {t.slug === "railway-station-finder" && (
            <p>
              <a href="https://github.com/ProgrammerNomad/indian-railway-station-search/blob/a0c8dcb7cf4275b1017ebe5f6c0eb0daa2f099bc/public/data/stationupdated.json">
                Station directory snapshot
              </a>
              . SINA has conflicting location data in the source, so the
              location is omitted.
            </p>
          )}
          {t.slug === "country-code-finder" && (
            <p>
              <a href="https://github.com/ProgrammerNomad/CountryKit/tree/d2b40da29d2fcf95093c0da321a52b35b8774955">
                CountryKit
              </a>{" "}
              / <a href="/tools/CountryKit-LICENSE.txt">MIT license</a>
            </p>
          )}
          <Link href={"/writing/" + t.guide}>Read the related exercise ↗</Link>
        </aside>
      </div>
    </Container>
  );
}
