// node lookup-benchmark.mjs > lookup-results.json
import { performance } from "node:perf_hooks";
import assert from "node:assert/strict";
const rows = [];
for (const size of [100, 1000, 10000]) {
  const data = Array.from({ length: size }, (_, i) => ({
    key: "station-" + i,
    value: i + 1,
  }));
  const keys = Array.from(
    { length: 1000 },
    (_, i) => "station-" + (i % 5 === 0 ? size : (i * 7919) % size),
  );
  const expected = keys.reduce(
    (n, key) => n + (data.find((x) => x.key === key)?.value ?? 0),
    0,
  );
  const scans = [],
    builds = [],
    reads = [];
  for (let round = -3; round < 7; round++) {
    const t = performance.now();
    const scan = keys.reduce(
      (n, key) => n + (data.find((x) => x.key === key)?.value ?? 0),
      0,
    );
    const a = performance.now();
    const index = new Map(data.map((x) => [x.key, x.value]));
    const b = performance.now();
    const lookup = keys.reduce((n, key) => n + (index.get(key) ?? 0), 0);
    const c = performance.now();
    assert.equal(scan, expected);
    assert.equal(lookup, expected);
    if (round >= 0) {
      scans.push(a - t);
      builds.push(b - a);
      reads.push(c - b);
    }
  }
  const median = (arr) => Number(arr.sort((a, b) => a - b)[3].toFixed(4));
  rows.push({
    size,
    scan: median(scans),
    build: median(builds),
    read: median(reads),
    checksum: expected,
  });
}
console.log(
  JSON.stringify(
    {
      runtime: process.version,
      platform: process.platform,
      arch: process.arch,
      rows,
    },
    null,
    2,
  ),
);
