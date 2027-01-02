import { extraTools } from "@/lib/extra-tools";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { BreadcrumbJsonLd, JsonLdScript } from "@/lib/seo/json-ld";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { siteUrl } from "@/lib/env";
import { tools } from "@/lib/tools";
import { getEntryBySlug } from "@/lib/content/loader";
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
  const guide = await getEntryBySlug("writing", t.guide);
  if (!guide) throw Error("Missing published guide for " + t.slug);
  const groups = [
    ...extraTools.map((x, i) => [
      x.slug,
      x.peer,
      i >= 10 ? "trip-lab" : i < 4 ? "json-formatter" : "git-command-builder",
    ]),
    [
      "trip-lab",
      "laptop-battery-calculator",
      "packing-optimizer",
      "travel-backpack-calculator",
      "power-bank-calculator",
    ],
    [
      "trip-lab",
      "motorcycle-fuel-range",
      "motorcycle-trip-calculator",
      "packing-optimizer",
    ],
    [
      "trip-lab",
      "nomad-destination-comparator",
      "internet-speed-calculator",
      "workation-comparison",
      "mobile-data-calculator",
    ],
    [
      "offline-development-simulator",
      "offline-development-checklist",
      "git-branch-visualizer",
      "git-command-builder",
    ],
    [
      "api-response-visualizer",
      "json-tree-explorer",
      "json-formatter",
      "regex-playground",
    ],
    ["sql-playground", "sql-formatter", "csv-validator", "json-tree-explorer"],
    [
      "trip-lab",
      "travel-budget-calculator",
      "mobile-data-calculator",
      "coding-readiness-planner",
    ],
    [
      "laptop-battery-calculator",
      "power-bank-calculator",
      "local-ai-memory-calculator",
      "travel-backpack-calculator",
    ],
    [
      "travel-backpack-calculator",
      "motorcycle-trip-calculator",
      "railway-station-finder",
      "trip-lab",
    ],
    [
      "workation-comparison",
      "travel-budget-calculator",
      "timezone-converter",
      "meeting-overlap-finder",
    ],
    [
      "commuter-coding-planner",
      "offline-development-checklist",
      "git-command-builder",
      "gitignore-generator",
    ],
    [
      "country-code-finder",
      "railway-station-finder",
      "csv-validator",
      "csv-to-json",
    ],
    ["json-formatter", "json-to-typescript", "csv-to-json", "sql-formatter"],
    [
      "cron-expression-builder",
      "unix-timestamp-converter",
      "timezone-converter",
      "meeting-overlap-finder",
    ],
    [
      "npm-dependency-analyzer",
      "download-time-calculator",
      "mobile-data-calculator",
      "docker-compose-generator",
    ],
    [
      "offline-environment-generator",
      "android-usb-debugging",
      "offline-development-checklist",
      "coding-readiness-planner",
    ],
    [
      "markdown-preview",
      "git-command-builder",
      "json-formatter",
      "gitignore-generator",
    ],
  ];
  const peers = groups.filter((g) => g.includes(t.slug)).flat();
  const related = tools
    .filter((x) => x.slug !== t.slug && peers.includes(x.slug))
    .sort(
      (a, b) =>
        Number(b.slug === "trip-lab") - Number(a.slug === "trip-lab") ||
        Number(tools.indexOf(b) >= 31) - Number(tools.indexOf(a) >= 31),
    )
    .slice(0, 5);
  const extra: Record<string, string> = {
    "laptop-battery-calculator":
      "At 10 W a 50 Wh battery with 20% reserved gives 4 hours. At 20 W it gives 2 hours. If the observed time is shorter, measure the load during a build and check current full-charge capacity.",
    "travel-backpack-calculator":
      "A 6.8 kg pack leaves 200 g under a 7 kg cap. A 500 g bottle puts it 300 g over. Reweigh the complete pack to catch cables and small accessories left off the list.",
    "local-ai-memory-calculator":
      "Four billion weights at 8 bits need about 3.73 GiB. At 16 bits they need about 7.45 GiB. If a longer prompt runs out of memory, check context size and runtime allocation.",
    "json-formatter":
      "Try an empty array and a nested object. Compact mode removes indentation while leaving spaces inside strings intact. A bare key like city needs double quotes. Keep a backup before formatting.",
    "timezone-converter":
      "In New York, 02:30 on 14 March 2027 is skipped. On 7 November 2027, 01:30 corresponds to both 05:30 and 06:30 UTC under current rules. Confirm the offset in the invitation.",
    "travel-budget-calculator":
      "A two-night stay at ₹900 plus three days at ₹400 costs ₹3,000 before fares. Add ₹500 travel and a 10% reserve for ₹3,850. Count overnight train legs separately to avoid double counting a room.",
    "railway-station-finder":
      "NDLS identifies New Delhi, while AGC identifies Agra Cantt. Try the full name if a partial match returns several options. Check the station and state on your booking before leaving.",
    "country-code-finder":
      "CA and CAN identify Canada, with calling code +1. IN and IND identify India, with +91. Store the ISO key alongside the number so a shared prefix cannot overwrite a selection.",
    "git-command-builder":
      "For a new branch named notes, use git switch -c notes. For a local archive choose Bundle and verify the file before leaving. A bundle does not include uncommitted edits or untracked photographs.",
    "offline-development-checklist":
      "Try the rehearsal twice. First start the server offline. Then restart the machine and repeat with an empty browser cache. If a font or a fixture fails, save a local equivalent and leave the check open.",
  };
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
              . SINA is Srinagar, Jammu and Kashmir, per the{" "}
              <a href="https://indianrailways.gov.in/station_name.pdf#page=139">
                Indian Railways directory, entry 4148
              </a>
              .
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
          {t.slug === "trip-lab" && (
            <>
              <span>03 / Three days by motorcycle</span>
              <p>
                60 Wh at 15 W gives 3.2 hours a day after reserve. Three days at
                600 MB use 1.8 GB. The example kit weighs 6 kg and spending
                totals ₹8,400. All four resources fit. Complete the four
                rehearsal steps separately to reach 8/8.
              </p>
            </>
          )}
          {extra[t.slug] && (
            <>
              <span>03 / Check the result</span>
              <p>{extra[t.slug]}</p>
            </>
          )}
          <Link href={"/writing/" + t.guide}>{guide?.frontmatter.title} ↗</Link>
        </aside>
      </div>
      <nav aria-label="Related tools" className={css.actions}>
        {related.map((t) => (
          <Link key={t.slug} href={"/tools/" + t.slug}>
            {t.title} ↗
          </Link>
        ))}
      </nav>
    </Container>
  );
}
