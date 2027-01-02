import { Lookup } from "./Lookup";
import lookup from "../../../public/examples/lookup-results.json";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
import compare from "../../../public/examples/format-test.json";
import results from "../../../public/examples/kit-sizes.json";
import css from "../tools/tools.module.css";
export const metadata = indexPageMetadata(
  "Offline development research and field tests",
  "Compare measured JavaScript array and Map lookup times, offline archive sizes and CSV compression with downloadable datasets and repeatable scripts.",
  "/research",
);
const protocols = [
  [
    "Build energy",
    "battery-benchmark",
    "Start unplugged at the same charge and brightness. Compare 30 minutes in the editor with 30 minutes of repeated builds. Repeat three times. Report the median drain and the laptop model.",
  ],
  [
    "Package traffic",
    "remote-data",
    "Use a disposable clone and separate caches. Record network bytes before and after each install with a fixed lockfile. Keep background downloads paused. Compare cold and warm runs.",
  ],
  [
    "Editor comparison",
    "offline-score",
    "Open the same Java folder in both editors without internet. Time the first successful run after restart. Record extensions and failed network lookups.",
  ],
  [
    "Bag audit",
    "packing-optimizer",
    "Weigh the empty bag and accessories individually, then compare their sum with the packed bag. Record anything missing from the first list.",
  ],
  [
    "Disconnected development",
    "offline-development-simulator",
    "Use a disposable checkout. Disconnect after preparation and try a cold launch, a test and a local commit. Record the first missing file.",
  ],
  [
    "Two nights at camp",
    "laptop-battery-calculator",
    "Start with usable capacity, subtract the first evening’s measured consumption and calculate the second evening without a recharge. Keep a save buffer.",
  ],
  [
    "Local models",
    "local-ai-memory-calculator",
    "Record model version, quantization, context length and peak process memory. Compare the estimate with the same prompt at two context lengths.",
  ],
  [
    "Motorcycle luggage",
    "luggage-balance",
    "Weigh both panniers including their cases. Record each transfer and reweigh each side. Equal mass alone cannot establish mounting stability.",
  ],
];
export default function Research() {
  const { data } = results,
    total = data.reduce((s, r) => s + r.bytes, 0),
    compressed = data.reduce((s, r) => s + r.gzip, 0);
  return (
    <Container className={css.shell}>
      <span>Nomad Programmer / Reproducible tests</span>
      <h1>What fits offline?</h1>
      <p>
        Should you compress a ZIP again before sending it over a hotspot? Across{" "}
        {data.length} exercise archives, the originals totalled {total} bytes.
        Gzipping each archive separately produced {compressed} bytes,{" "}
        {Math.abs(total - compressed)} bytes{" "}
        {total > compressed ? "less" : "more"}.
      </p>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "Nomad Programmer exercise archive sizes",
          description: metadata.description,
          url: siteUrl + "/research",
          creator: { "@type": "Person", name: "Shiv Singh" },
          distribution: {
            "@type": "DataDownload",
            encodingFormat: "application/json",
            contentUrl: siteUrl + "/examples/kit-sizes.json",
          },
        }}
      />
      <div className={css.panel}>
        {data.map((r) => (
          <div key={r.file}>
            <a href={"/examples/" + r.file} download>
              {r.file} ↓
            </a>
            <dl className={css.chart}>
              {[r.bytes, r.gzip].map((n, i) => (
                <div key={i}>
                  <dt>{i ? "ZIP + gzip" : "ZIP"}</dt>
                  <dd>{n} bytes</dd>
                  <div className={css.track}>
                    <span
                      style={{
                        transform:
                          "scaleX(" + n / Math.max(r.bytes, r.gzip) + ")",
                      }}
                    />
                  </div>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
      <h2>Repeat the test</h2>
      <p>
        Using Node {results.node} and zlib {results.zlib}, read each archive as
        a buffer. Record its length and the length of gzipSync(buffer,{" "}
        {"{ level: 9 }"}). Compare the files separately. Each pair of bars is
        scaled to the larger of the two values. This measures file bytes only.
        Network overhead, caching and download time are outside the experiment.
      </p>
      <div className={css.actions}>
        <a href="/examples/kit-sizes.json" download>
          Download data ↓
        </a>
        <a href="/examples/measure-kits.mjs" download>
          Reproduce with Node ↓
        </a>
        <Link href="/tools/download-time-calculator">
          Estimate transfer time ↗
        </Link>
      </div>
      <h2>How much does a receipt export cost?</h2>
      <p>
        We generated the same synthetic bus, food and room receipts at three
        sizes. Each row has a numeric ID, a category and an integer amount in
        paise. The script verifies a lossless CSV round trip for these simple
        strings. It measures UTF-8 bytes with no trailing newline, before and
        after gzip level 9.
      </p>
      <div className={css.cards}>
        {compare.data.map(({ count, formats }) => (
          <article key={count} className={css.panel}>
            <h3>{count} receipts</h3>
            {formats.map((f) => (
              <p key={f.type}>
                <strong>{f.type.toUpperCase()}</strong>
                <br />
                {f.bytes} bytes raw
                <br />
                {f.gzip} bytes compressed
              </p>
            ))}
          </article>
        ))}
      </div>
      <p>
        For 1,000 rows the raw difference is{" "}
        {compare.data[2].formats[0].bytes - compare.data[2].formats[1].bytes}{" "}
        bytes. After compression the absolute gap is{" "}
        {Math.abs(
          compare.data[2].formats[0].gzip - compare.data[2].formats[1].gzip,
        )}{" "}
        bytes. Repeated keys compress well. This sample excludes quoted fields,
        photographs, transport headers and database overhead.
      </p>
      <p>
        In a new folder run <code>node format-test.mjs</code> with Node{" "}
        {compare.node} and zlib {compare.zlib}. This writes format-test.json in
        the working directory.
      </p>
      <div className={css.actions}>
        <a download href="/examples/format-test.mjs">
          Get the script ↓
        </a>
        <a download href="/examples/format-test.json">
          Get results ↓
        </a>
        <Link href="/tools/json-to-csv">Convert sample rows ↗</Link>
        <Link href="/writing/travel-expense-tracker">Build the tracker ↗</Link>
      </div>
      <h2 id="lookup">Array.find or Map for offline station search?</h2>
      <p>
        Imagine a timetable with unique station codes. For one search you can
        stop at the first matching row. For a thousand searches, is it worth
        building an index? Choose a table size. Each bar is relative to the
        longest stage at that size.
      </p>
      <Lookup />
      <p>
        Each batch contains 1,000 exact key searches with 200 misses. The script
        checks both sums, discards three warmups and reports the median of seven
        batches per stage on Node {lookup.runtime} ({lookup.platform},{" "}
        {lookup.arch}). These are synthetic records on one machine. A real
        station name search also needs spelling and alias handling.
      </p>
      <p>
        For a fresh index, budget for both build and read time. If the index
        already exists, compare only the reads. Try reducing the batch to a
        single key in the script and measure again. The Map consumes extra
        memory and must be updated when the source changes.
      </p>
      <JsonLdScript
        data={{
          "@context": "https://schema.org",
          "@type": "Dataset",
          name: "JavaScript station key lookup benchmark",
          description:
            "Median milliseconds for 1000 searches across three synthetic table sizes.",
          url: siteUrl + "/research#lookup",
          creator: { "@type": "Person", name: "Shiv Singh" },
          distribution: {
            "@type": "DataDownload",
            contentUrl: siteUrl + "/examples/lookup-results.json",
            encodingFormat: "application/json",
          },
        }}
      />
      <div className="flex flex-wrap gap-5">
        <a href="/examples/lookup-benchmark.mjs" download>
          Download script ↗
        </a>
        <a href="/examples/lookup-results.json" download>
          Results JSON ↗
        </a>
        <Link href="/labs/javascript-interview">Practise JavaScript ↗</Link>
      </div>
      <pre>node lookup-benchmark.mjs</pre>
      <h2>Field test protocols</h2>
      <p>
        These are repeatable exercises. Supply your own readings in the linked
        tools.
      </p>
      <div className={css.cards}>
        {protocols.map(([title, slug, note]) => (
          <Link key={slug} href={"/tools/" + slug}>
            <h2>{title}</h2>
            <p>{note}</p>Run exercise ↗
          </Link>
        ))}
      </div>
    </Container>
  );
}
