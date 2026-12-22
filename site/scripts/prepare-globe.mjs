// Rebuild globe rings from the checked-in official India outline and
// Natural Earth India point-of-view country polygons.
import fs from "node:fs/promises";

const india = JSON.parse(
  await fs.readFile("src/lib/travel/data/india-outline.json", "utf8"),
);
const world = JSON.parse(
  await fs.readFile("src/lib/travel/data/world-india-pov.json", "utf8"),
);

function simplify(points, tolerance = 0.25) {
  if (points.length <= 3) return points;
  const start = points[0],
    end = points.at(-1);
  let farthest = 0,
    index = 0;
  const dx = end[0] - start[0],
    dy = end[1] - start[1],
    norm = dx * dx + dy * dy;
  for (let i = 1; i < points.length - 1; i++) {
    const t = norm
      ? Math.max(
          0,
          Math.min(
            1,
            ((points[i][0] - start[0]) * dx + (points[i][1] - start[1]) * dy) /
              norm,
          ),
        )
      : 0;
    const distance =
      (points[i][0] - start[0] - t * dx) ** 2 +
      (points[i][1] - start[1] - t * dy) ** 2;
    if (distance > farthest) {
      farthest = distance;
      index = i;
    }
  }
  return farthest > tolerance ** 2
    ? [
        ...simplify(points.slice(0, index + 1), tolerance).slice(0, -1),
        ...simplify(points.slice(index), tolerance),
      ]
    : [start, end];
}

function ringsFromGeometry(geometry) {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return [geometry.coordinates[0]];
  if (geometry.type === "MultiPolygon")
    return geometry.coordinates.map((polygon) => polygon[0]);
  return [];
}

function toGlobeRing(ring, tolerance) {
  return simplify(ring, tolerance).map((p) =>
    p.map((n) => Math.round(n * 100) / 100),
  );
}

const indiaRings = india.features.flatMap((feature) =>
  ringsFromGeometry(feature.geometry)
    .map((ring) => toGlobeRing(ring, 0.18))
    .filter((ring) => ring.length > 3),
);
const worldRings = world.countries.flatMap((country) =>
  country.rings
    .map((ring) => toGlobeRing(ring, 0.08))
    .filter((ring) => ring.length > 3),
);
const rings = [...worldRings, ...indiaRings];

await fs.mkdir("src/lib/travel/data", { recursive: true });
await fs.writeFile(
  "src/lib/travel/data/world-rings.json",
  JSON.stringify(rings),
);
console.log(
  JSON.stringify({
    indiaRings: indiaRings.length,
    worldRings: worldRings.length,
    rings: rings.length,
    points: rings.reduce((n, r) => n + r.length, 0),
    bytes: JSON.stringify(rings).length,
  }),
);
