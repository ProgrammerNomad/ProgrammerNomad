import { practice } from "@/lib/practice";
import Link from "next/link";
import { paths } from "@/lib/paths";
import { Container } from "@/components/ui/Container";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
import css from "../tools/tools.module.css";
export const metadata = indexPageMetadata(
  "Learning paths for traveling developers",
  "Follow four practical learning paths on coding in transit, offline builds, motorcycle travel and open source. Save progress locally and try the exercises.",
  "/paths",
);
export default function Directory() {
  return (
    <Container className={css.shell}>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: paths.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.title,
            url: siteUrl + "/paths/" + p.slug,
          })),
        }}
      />
      <p className="font-mono text-lime">FIELD SCHOOL / 04</p>
      <h1>Learning paths</h1>
      <p>
        Pick a problem you expect on your next trip. Each path combines reading,
        hands-on practice and a short test. Checkmarks stay in this browser.
      </p>
      <div className={css.cards}>
        {paths.map((p) => (
          <Link href={"/paths/" + p.slug} key={p.slug}>
            <span>{p.steps.length} steps ↗</span>
            <h2>{p.title}</h2>
            <p>{p.summary}</p>
            <p>First step · {p.steps[0][1]}</p>
          </Link>
        ))}
      </div>
      <h2 id="practice">Hands-on practice</h2>
      <div className={css.cards}>
        {practice.map((x) => (
          <Link key={x.slug} href={"/labs/" + x.slug}>
            <strong>{x.title} ↗</strong>
            <p>{x.summary}</p>
          </Link>
        ))}
      </div>
      <div className={css.actions}>
        <Link href="/tools">Browse the tools ↗</Link>
        <Link href="/research">Repeat a benchmark ↗</Link>
      </div>
    </Container>
  );
}
