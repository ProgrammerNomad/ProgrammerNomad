import { boundarySegments } from "../src/lib/travel/geography";
import { projectDestination } from "../src/components/hero/poster-projection";
import { getPosterPaths } from "../src/components/hero/poster-paths";
import { brotliCompressSync, constants } from "node:zlib";
const center = { lat: 26, lng: 78 };
const before = [false, true].map((shared) =>
  boundarySegments
    .filter((s) => s.shared === shared)
    .map(({ a, b }) => {
      const from = projectDestination({ lat: a[1], lng: a[0] }, center),
        to = projectDestination({ lat: b[1], lng: b[0] }, center);
      return from.visible && to.visible
        ? `M${from.x.toFixed(1)},${from.y.toFixed(1)}L${to.x.toFixed(1)},${to.y.toFixed(1)}`
        : "";
    })
    .join(""),
);
for (const [name, paths] of Object.entries({
  before,
  after: getPosterPaths(center),
})) {
  const bytes = Buffer.from(paths.join(""));
  console.log(
    name,
    bytes.length,
    brotliCompressSync(bytes, {
      params: { [constants.BROTLI_PARAM_QUALITY]: 5 },
    }).length,
  );
}
