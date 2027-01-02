import { practice } from "@/lib/practice";
import Progress from "../Progress";
import { paths } from "@/lib/paths";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { BreadcrumbJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
import css from "../../tools/tools.module.css";
export const generateStaticParams = () => paths.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function find({ params }: Props) {
  const { slug } = await params;
  return paths.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return indexPageMetadata(p.title, p.summary, "/paths/" + p.slug);
}
export default async function Route(props: Props) {
  const p = await find(props);
  return (
    <Container className={css.shell}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Learning paths", path: "/paths" },
          { name: p.title, path: "/paths/" + p.slug },
        ]}
      />
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: p.title,
          itemListElement: p.steps.map(([href, name], i) => ({
            "@type": "ListItem",
            position: i + 1,
            name,
            url: siteUrl + href,
          })),
        }}
      />
      <Link href="/paths">← Learning paths</Link>
      <h1>{p.title}</h1>
      <p>{p.summary}</p>
      <ol className={css.cards}>
        {p.steps.map(([href, name, detail], i) => (
          <li key={href}>
            <Link className="block h-full" href={href}>
              <span>
                0{i + 1} / {href.split("/")[1]} ↗
              </span>
              <h2>{name}</h2>
              <p>{detail}</p>
            </Link>
          </li>
        ))}
      </ol>
      {practice
        .filter((x) => x.path === p.slug)
        .map((x) => (
          <Link className="dispatch-link" key={x.slug} href={"/labs/" + x.slug}>
            {x.title} ↗
          </Link>
        ))}
      <Progress key={p.slug} slug={p.slug} steps={p.steps} />
      <nav className={css.actions} aria-label="More learning paths">
        <Link href="/paths">All learning paths ↗</Link>
        {paths
          .filter((x) => x !== p)
          .map((x) => (
            <Link key={x.slug} href={"/paths/" + x.slug}>
              {x.title} ↗
            </Link>
          ))}
      </nav>
    </Container>
  );
}
