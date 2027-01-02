import { paths } from "@/lib/paths";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { tools } from "@/lib/tools";
import { indexPageMetadata } from "@/lib/seo/metadata";
import css from "./tools.module.css";
export const metadata = indexPageMetadata(
  "Free developer and travel tools",
  "Plan laptop power, convert meeting times, format JSON and find railway stations with 61 browser tools for developers on the road.",
  "/tools",
);
export default function Tools() {
  return (
    <Container className={css.shell}>
      <span className="atlas-meta">
        {tools.length} utilities / Runs locally
      </span>
      <h1>Developer & travel tools</h1>
      <Link className="dispatch-link" href="/paths#practice">Try a hands-on simulator ↗</Link>
      <p>
        Start with a working example. Change the inputs and see the result here
        in your browser.
      </p>
      <Link className={css.feature} href="/tools/trip-lab">
        <span>Featured / Trip Lab ↗</span>
        <h2>Can your setup handle the trip?</h2>
        <p>Check power, data, luggage and cost. Print a plan for the road.</p>
      </Link>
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
      <nav className={css.actions} aria-label="Tool categories">
        <a href="#planning">Trip planning</a>
        <a href="#development">Development</a>
        <a href="#data">Data and time</a>
      </nav>
      {Object.entries({
        planning: [
          0, 1, 5, 6, 8, 9, 10, 11, 12, 13, 18, 19, 29, 32, 38, 39, 40, 51, 52,
          53, 54, 55, 56, 57, 58, 59, 60,
        ],
        development: [
          2, 7, 14, 15, 17, 26, 27, 31, 33, 34, 35, 36, 37, 45, 46, 47, 48, 49,
          50,
        ],
        data: [3, 4, 16, 20, 21, 22, 23, 24, 25, 28, 41, 42, 43, 44],
      }).map(([group, ids]) => (
        <section key={group} id={group} style={{ scrollMarginTop: "6rem" }}>
          <h2>
            {group === "planning"
              ? "Trip planning"
              : group === "development"
                ? "Development"
                : "Data and time"}
          </h2>
          <div className={css.cards}>
            {tools.map(
              (t, i) =>
                ids.includes(i) && (
                  <Link key={t.slug} href={"/tools/" + t.slug}>
                    <span>/{String(i + 1).padStart(2, "0")} ↗</span>
                    <h2>{t.title}</h2>
                    <p>{t.summary}</p>
                  </Link>
                ),
            )}
          </div>
        </section>
      ))}
    </Container>
  );
}
