import { gzipSync } from "node:zlib";
import { writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const data = [10, 100, 1000].map((count) => {
  const items = Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    tag: ["bus", "food", "room"][i % 3],
    paise: (((i * 17) % 200) + 1) * 100,
  }));
  const formats = {
    json: JSON.stringify(items),
    csv: [
      "id,tag,paise",
      ...items.map((r) => [r.id, r.tag, r.paise].join(",")),
    ].join("\n"),
  };
  assert.deepEqual(
    formats.csv
      .split("\n")
      .slice(1)
      .map((line) => {
        const [id, tag, paise] = line.split(",");
        return { id: +id, tag, paise: +paise };
      }),
    items,
  );
  return {
    count,
    formats: Object.entries(formats).map(([type, text]) => ({
      type,
      bytes: Buffer.byteLength(text),
      gzip: gzipSync(text, { level: 9 }).length,
    })),
  };
});
writeFileSync(
  "format-test.json",
  JSON.stringify(
    { node: process.version, zlib: process.versions.zlib, data },
    null,
    2,
  ) + "\n",
);
