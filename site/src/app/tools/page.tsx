import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { tools } from "@/lib/tools";
import { indexPageMetadata } from "@/lib/seo/metadata";
import css from "./tools.module.css";
export const metadata = indexPageMetadata(
  "Free developer and travel tools",
  "Plan laptop power, convert meeting times, format JSON and find railway stations with ten browser tools for developers on the road.",
  "/tools",
);
export default function Tools() {
  return (
    <Container className={css.shell}>
      <span className="atlas-meta">10 utilities / Runs locally</span>
      <h1>Developer & travel tools</h1>
      <p>
        Start with a working example. Change the inputs and see the result here
        in your browser.
      </p>
      <div className={css.cards}>
        {tools.map((t, i) => (
          <Link key={t.slug} href={"/tools/" + t.slug}>
            <span>/{String(i + 1).padStart(2, "0")} ↗</span>
            <h2>{t.title}</h2>
            <p>{t.summary}</p>
          </Link>
        ))}
      </div>
    </Container>
  );
}
