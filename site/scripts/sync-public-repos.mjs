import { writeFile } from "node:fs/promises";

const projects = new Map();
for (let page = 1; ; page++) {
  const url = new URL("https://api.github.com/users/ProgrammerNomad/repos");
  url.searchParams.set("per_page", "100");
  url.searchParams.set("page", String(page));
  const response = await fetch(url);
  if (!response.ok) throw new Error("GitHub returned " + response.status);
  const rows = await response.json();
  for (const repo of rows) {
    if (
      repo.private ||
      repo.owner.login !== "ProgrammerNomad" ||
      !/^https:\/\/github\.com\/ProgrammerNomad\/[\w.-]+$/.test(repo.html_url)
    )
      throw new Error("Unexpected repository");
    projects.set(repo.id, {
      name: repo.name,
      url: repo.html_url,
      description: repo.description?.trim() || "",
      language: repo.language || "",
      license:
        repo.license?.spdx_id === "NOASSERTION"
          ? ""
          : repo.license?.spdx_id || "",
      fork: repo.fork,
    });
  }
  if (rows.length < 100) break;
}
if (!projects.size) throw new Error("Empty repository list");
const sorted = [...projects.values()].sort(
  (a, b) =>
    Number(a.fork) - Number(b.fork) || a.name.localeCompare(b.name, "en"),
);
await writeFile(
  "content/github-repos.json",
  JSON.stringify(sorted, null, 2) + "\n",
);
console.log("Public repositories:", sorted.length);
