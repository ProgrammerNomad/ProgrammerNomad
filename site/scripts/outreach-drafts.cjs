// Generate local suggestions only. Never authenticate or publish.
const fs = require("node:fs");
const base = "https://www.nomadprogrammer.in";
const list = require("../content/youtube/catalog.json").videos;
const repos = require("../content/github-repos.json");
const lines = [
  "# Optional link drafts",
  "",
  "Check that each destination is live and the source still public before using these drafts.",
  "",
  "## Video descriptions",
];
const journeys = fs
  .readdirSync("content/field-notes")
  .filter((n) => n.endsWith(".mdx"))
  .map(
    (file) => require("gray-matter").read("content/field-notes/" + file).data,
  )
  .filter((j) => j.published && j.youtubeVideoId);
for (const video of list) {
  const journal = journeys.find((j) => j.youtubeVideoId === video.id);
  const url = journal ? "/field-notes/" + journal.slug : "/videos/" + video.id;
  lines.push(
    "",
    "### " + video.title,
    "",
    journal
      ? "Route notes and photographs for this trip " + base + url
      : "Watch this film and explore the travel archive " + base + url,
  );
}
lines.push("", "## GitHub README suggestions");
for (const [slug, label, href] of [
  ["fynos", "Walk through the boot exercise", "/work/fynos"],
  ["gitsyncwp", "Practice resolving a Git conflict", "/tools/merge-conflict"],
  ["nomad-alarm", "Compare local times before a call", "/tools/world-meeting"],
  ["laracorekit", "Explore joins with a sample dataset", "/tools/sql-joins"],
  ["dashpix", "Try a responsive grid", "/tools/css-grid-playground"],
  [
    "json-auto-formatter",
    "Inspect nested fields in a JSON tree",
    "/tools/json-tree-explorer",
  ],
  [
    "countrykit",
    "Look up country codes in your browser",
    "/tools/country-code-finder",
  ],
  [
    "indian-railway-station-search",
    "Try a station lookup",
    "/tools/railway-station-finder",
  ],
  [
    "shiprocket-woo-shipping",
    "Reproduce a checkout rate issue",
    "/writing/shiprocket-woocommerce-rates",
  ],
  [
    "database-api-for-laravel",
    "Practise reading sample response codes",
    "/tools/api-response-visualizer",
  ],
]) {
  const repo = repos.find(
    (r) => !r.fork && r.url.toLowerCase().endsWith("/" + slug),
  );
  if (repo)
    lines.push(
      "",
      "### " + repo.url,
      "",
      "[" + label + "](" + base + href + ")",
    );
}
fs.writeFileSync(
  "OUTREACH-DRAFTS.md",
  lines.join("\n").replace(/[\u2013\u2014]/g, "-") + "\n",
);
