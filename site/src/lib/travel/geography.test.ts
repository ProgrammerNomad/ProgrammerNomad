import { describe, it, expect } from "vitest";
import { isLand, boundarySegments, geography } from "./geography";
import indiaOutline from "./data/india-outline.json";

describe("sourced globe geography", () => {
  it("recognizes continents rather than bounding rectangles", () => {
    for (const [lat, lng] of [
      [28.6, 77.2],
      [48.8, 2.3],
      [-33.8, 151.2],
      [40.76, -73.98],
      [-23.5, -46.6],
    ])
      expect(isLand(lat, lng)).toBe(true);
    for (const [lat, lng] of [
      [0, -140],
      [0, 0],
      [0, 80],
      [30, -40],
    ])
      expect(isLand(lat, lng)).toBe(false);
  });
  it("uses finite short segments across the dateline", () => {
    expect(boundarySegments.length).toBeGreaterThan(5000);
    for (const { a, b } of boundarySegments) {
      expect([...a, ...b].every(Number.isFinite)).toBe(true);
      expect(Math.abs(a[0] - b[0])).toBeLessThanOrEqual(2.001);
      expect(Math.abs(a[1] - b[1])).toBeLessThanOrEqual(2.001);
    }
  });
  it("keeps recorded Indian destinations on land inside the official outline", () => {
    for (const [lat, lng] of [
      [28.61, 77.21],
      [34.15, 77.58],
      [34.08, 74.8],
      [34.56, 76.13],
      [32.73, 74.86],
      [34.54, 77.56],
      [27.1, 93.62],
      [35.1, 79.7],
    ])
      expect(isLand(lat, lng)).toBe(true);
  });
  it("reaches the official northern and northeastern India extents", () => {
    const indiaPoints = indiaOutline.features.flatMap((feature) =>
      feature.geometry.coordinates.flatMap((polygon) => polygon[0]),
    );
    const atlasLats = indiaPoints.map((point) => point[1]);
    const atlasLngs = indiaPoints.map((point) => point[0]);
    expect(Math.max(...atlasLats)).toBeGreaterThan(36.9);
    expect(Math.max(...atlasLngs)).toBeGreaterThan(97.3);
    expect(Math.min(...atlasLats)).toBeLessThan(8);

    const globeIndia = geography.filter((ring) => {
      const xs = ring.map((point) => point[0]);
      const ys = ring.map((point) => point[1]);
      return (
        Math.min(...xs) >= 68 &&
        Math.max(...xs) <= 98 &&
        Math.min(...ys) >= 6 &&
        Math.max(...ys) <= 38
      );
    });
    const globeLats = globeIndia.flatMap((ring) =>
      ring.map((point) => point[1]),
    );
    const globeLngs = globeIndia.flatMap((ring) =>
      ring.map((point) => point[0]),
    );
    expect(globeIndia.length).toBeGreaterThan(0);
    expect(Math.max(...globeLats)).toBeGreaterThan(36.9);
    expect(Math.max(...globeLngs)).toBeGreaterThan(97.3);
  });
});
