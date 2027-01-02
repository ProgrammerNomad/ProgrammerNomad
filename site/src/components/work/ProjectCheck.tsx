import Link from "next/link";
const checks: Record<string, string[]> = {
  "indian-railway-station-search": [
    "Station search",
    "Try SINA, then search Srinagar. Record the district and code for each match. Repeat with a cached directory.",
    "Do not silently select a station from a shared district name. Compare the code and station label.",
    "railway-station-finder",
  ],
  "shiprocket-woo-shipping": [
    "Quote freshness",
    "Use one staging product and change only the destination from 110001 to 400001. Simulate an unavailable response.",
    "Check whether checkout clears the old quote. Record the product weight, destination and request status without customer data.",
    "http-status",
  ],
  countrykit: [
    "Shared dialing prefixes",
    "Select Canada, store CA and reload the list in reverse order. Repeat using only +1.",
    "The ISO key should identify the original selection. A shared calling prefix cannot do that alone.",
    "country-code-finder",
  ],
  likhaeditor: [
    "Round-trip text",
    "Enter a heading, a link and an empty paragraph. Save, reload and undo the last edit.",
    "Compare structure as well as visible text. A preserved caption with a missing link is a failed round trip.",
    "markdown-table",
  ],
  fynos: [
    "First visible output",
    "In a disposable emulator, start from a clean image. Record the first line and when keyboard input becomes available.",
    "Separate failure to boot from failure to accept input. Record the image version with each observation.",
    "markdown-table",
  ],
  "json-auto-formatter": [
    "Keys and strings",
    "Format a record with a string ID of 004 and an empty list. Compare parsed values.",
    "A numeric 4 would lose information. The list should remain an array.",
    "json-diff",
  ],
  gitsyncwp: [
    "Restore a media post",
    "In an isolated local WordPress sandbox, make a sample post with an attachment. Compare the file and post revisions.",
    "Verify that the media opens after restore. Use synthetic content only. Never publish database dumps or credentials.",
    "git-branch-visualizer",
  ],
  "nomad-alarm": [
    "Boundary crossing",
    "Replay synthetic positions 150 m, 90 m and 85 m from a target with a 100 m radius.",
    "Check whether the last two positions create a duplicate alert. Record the time between fixes.",
    "road-stops",
  ],
  laracorekit: [
    "Module contract",
    "Use a test database. Exercise a list route with a fixture, then repeat with the fixture removed.",
    "Compare the response structure and empty state. Separate an empty collection from a missing route.",
    "api-response-visualizer",
  ],
  dashpix: [
    "Stale readings",
    "Feed a sample series of 40, 42 and a missing reading into a test view.",
    "Verify whether the last reading is identified as stale. Treating a missing measurement as zero changes the chart.",
    "json-tree-explorer",
  ],
};
export function ProjectCheck({ slug }: { slug: string }) {
  const row = checks[slug];
  if (!row) return null;
  return (
    <section className="mt-12 border-l-2 border-lime pl-5 max-w-prose">
      <p className="atlas-meta">Suggested test / {row[0]}</p>
      <p className="mt-3">{row[1]}</p>
      <details className="mt-4">
        <summary className="text-lime cursor-pointer">What to verify</summary>
        <p className="my-4">{row[2]}</p>
        <Link className="text-lime underline" href={"/tools/" + row[3]}>
          Open companion tool ↗
        </Link>
      </details>
    </section>
  );
}
