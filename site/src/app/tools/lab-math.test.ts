import { it, expect } from "vitest";
import { diff, cron, settle, clock } from "./lab-math";
it("compares keys and preserves types", () => {
  expect(diff({ a: 1, b: 2 }, { b: 2, a: 1 })).toEqual([]);
  expect(diff({ "x/y": "2" }, { "x/y": 2 })).toEqual(['/x~1y "2" → 2']);
});
it("counts six weeks across a month boundary", () => {
  expect(cron("*/15 8 * * 1-5", "2027-01-12").count).toBe(120);
  expect(cron("0 0 * * 7", "2027-01-01").count).toBe(6);
  expect(() => cron("*/0 * * * *", "2027-01-01")).toThrow();
});
it("settles paise including remainder", () => {
  expect(settle([100, 0, 0])).toEqual([
    "Rider 2 → Rider 1 ₹0.33",
    "Rider 3 → Rider 1 ₹0.33",
  ]);
  expect(settle([500, 500])).toEqual([]);
});
it("rolls past midnight", () => expect(clock(1550)).toBe("Day 2 · 01:50"));
