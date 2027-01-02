// Local only. Never put Search Console or analytics exports in public/.
const fs = require("node:fs"),
  path = require("node:path"),
  Papa = require("papaparse");
const [folder, aiFile] = process.argv.slice(2);
function csv(file) {
  const result = Papa.parse(fs.readFileSync(file, "utf8"), {
    header: true,
    skipEmptyLines: true,
  });
  if (result.errors.length) throw Error("Invalid CSV: " + file);
  return result.data;
}
function number(n) {
  const x = Number(n?.replaceAll(",", ""));
  if (!n?.trim() || !Number.isSafeInteger(x) || x < 0)
    throw Error("Missing or invalid count");
  return x;
}
if (!folder)
  throw Error(
    "Pass a Search Console export directory and optional daily AI referral CSV",
  );
const read = (name) => csv(path.join(folder, name + ".csv"));
const filters = read("Filters");
if (filters.some((row) => !["Date", "Search type"].includes(row.Filter)))
  throw Error("Use an unfiltered export");
const rows = read("Chart")
  .sort((a, b) => a.Date.localeCompare(b.Date))
  .slice(-56);
if (
  rows.length !== 56 ||
  rows.some(
    (d, i) => Date.parse(d.Date) !== Date.parse(rows[0].Date) + 86400000 * i,
  )
)
  throw Error("Need 56 consecutive daily rows");
const ai = new Map();
if (aiFile)
  for (const row of csv(aiFile)) {
    if (ai.has(row.Date)) throw Error("Duplicate analytics day");
    ai.set(row.Date, number(row.Referrals));
  }
const sum = (days, key) => days.reduce((n, r) => n + number(r[key]), 0);
function report(days) {
  const clicks = sum(days, "Clicks"),
    impressions = sum(days, "Impressions");
  return {
    from: days[0].Date,
    to: days.at(-1).Date,
    clicks,
    impressions,
    ctr: impressions ? (100 * clicks) / impressions : null,
    referrals: days.every((d) => ai.has(d.Date))
      ? days.reduce((n, d) => n + ai.get(d.Date), 0)
      : null,
  };
}
const before = report(rows.slice(0, 28)),
  after = report(rows.slice(28));
const delta = {};
for (const key of ["clicks", "impressions", "ctr", "referrals"])
  delta[key] =
    before[key] == null || after[key] == null
      ? null
      : +(after[key] - before[key]).toFixed(3);
console.log(
  "Two 28-day windows. CTR in percent, delta in percentage points. Null means unknown. AI referrals are separate observed events.",
);
console.table({ before, after, delta });
const pages = read("Pages");
const top = (key) =>
  read(key)
    .filter((x) => number(x.Clicks) === 0)
    .sort((a, b) => number(b.Impressions) - number(a.Impressions))
    .slice(0, 10);
console.log("Zero-click opportunities over the full export period");
console.table(top("Pages"));
console.table(top("Queries"));
async function check() {
  const base = "http://127.0.0.1:3000";
  const response = await fetch(base + "/sitemap.xml");
  if (!response.ok)
    throw Error("Start the local production server on port 3000");
  const paths = Array.from(
    (await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g),
    (m) => new URL(m[1]).pathname,
  );
  if (!paths.length) throw Error("No sitemap URLs");
  const visible = new Set(
    pages.map((row) => new URL(row["Top pages"]).pathname),
  );
  const gaps = paths.filter((p) => !visible.has(p));
  console.log(
    paths.length,
    "sitemap entries,",
    gaps.length,
    "absent from performance rows. Inspect indexing separately in Search Console.",
  );
  console.log(
    gaps
      .filter((p) => /^\/(labs|research|paths|writing)\b/.test(p))
      .slice(0, 15),
  );
}
check().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});
