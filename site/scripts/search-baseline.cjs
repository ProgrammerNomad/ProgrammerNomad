// Run locally against an unfiltered Search Console export directory.
const fs = require("node:fs"),
  path = require("node:path"),
  Papa = require("papaparse");
const folder = process.argv[2];
if (!folder) throw Error("Supply the extracted export folder");
const read = (f) =>
  Papa.parse(fs.readFileSync(path.join(folder, f + ".csv"), "utf8"), {
    header: true,
    skipEmptyLines: true,
  }).data;
const chart = read("Chart"),
  queries = read("Queries"),
  pages = read("Pages"),
  devices = read("Devices");
if (read("Filters").some((x) => x.Filter === "Query"))
  throw Error("Remove query filters for the baseline");
const sum = (r, k) => r.reduce((a, x) => a + Number(x[k]), 0);
const totals = (r) => ({
  clicks: sum(r, "Clicks"),
  impressions: sum(r, "Impressions"),
});
console.log(
  JSON.stringify(
    {
      from: chart[0].Date,
      to: chart.at(-1).Date,
      total: totals(chart),
      visibleQueries: queries.length,
      reported: totals(queries),
      devices,
      pages: pages.slice(0, 12),
      discovery: pages.filter((x) =>
        /\/(tools|paths|research)(\/|$)/.test(x["Top pages"]),
      ),
    },
    null,
    2,
  ),
);
