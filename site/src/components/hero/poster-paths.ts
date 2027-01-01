import { boundarySegments } from "@/lib/travel/geography";
import { projectDestination } from "./poster-projection";
// Quantize to half a viewBox unit. Never connect across a hidden edge or ring break.
export function getPosterPaths(center: { lat: number; lng: number }) {
  return [false, true].map((shared) => {
    let path = "",
      last = "",
      drawing = false;
    for (const s of boundarySegments) {
      if (s.shared !== shared) continue;
      const [a, b] = [s.a, s.b].map(([lng, lat]) => {
        const p = projectDestination({ lat, lng }, center);
        return p.visible
          ? [Math.round(p.x * 2) / 2, Math.round(p.y * 2) / 2].join(",")
          : "";
      });
      if (!a || !b) {
        last = "";
        continue;
      }
      if (a === b) continue;
      if (a !== last) {
        path += "M" + a;
        drawing = false;
      }
      path += (drawing ? " " : "L") + b;
      last = b;
      drawing = true;
    }
    return path;
  });
}
