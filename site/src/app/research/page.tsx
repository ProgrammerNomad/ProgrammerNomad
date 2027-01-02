import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { indexPageMetadata } from "@/lib/seo/metadata";
import { JsonLdScript } from "@/lib/seo/json-ld";
import { siteUrl } from "@/lib/env";
import results from "../../../public/examples/kit-sizes.json";
import css from "../tools/tools.module.css";
export const metadata = indexPageMetadata(
  "Offline development research and field tests",
  "Compare measured exercise archive sizes, reproduce the compression test and collect laptop, bandwidth and packing measurements.",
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
