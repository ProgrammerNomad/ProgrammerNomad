// Place downloaded ZIPs under public/examples and run node measure-kits.mjs from the parent of public.
import fs from "node:fs";
import { gzipSync } from "node:zlib";
const files = fs
  .readdirSync("public/examples")
  .filter((x) => x.endsWith(".zip"))
  .sort();
const data = files.map((file) => {
  const raw = fs.readFileSync("public/examples/" + file);
  return { file, bytes: raw.length, gzip: gzipSync(raw, { level: 9 }).length };
});
fs.writeFileSync(
  "public/examples/kit-sizes.json",
  JSON.stringify(
    { node: process.version, zlib: process.versions.zlib, data },
    null,
    2,
  ) + "\n",
);
