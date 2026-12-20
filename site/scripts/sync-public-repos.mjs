import { writeFile } from "node:fs/promises";
import { fetchOriginals } from "../src/lib/content/github.mjs";

const projects = await fetchOriginals();
await writeFile(
  "content/github-repos.json",
  JSON.stringify(projects, null, 2) + "\n",
);
console.log("Public original projects:", projects.length);
