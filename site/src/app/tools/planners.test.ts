import { describe, it, expect } from "vitest";
import { planners } from "./planners";
function run(
  slug: string,
  changes: Record<string, string> = {},
  checked = false,
) {
  const t = planners[slug],
    fields = Object.entries(t.fields);
  const v = {
    ...Object.fromEntries(
      fields.map(([k, x]) => [k, String(Array.isArray(x) ? x[0] : x)]),
    ),
    ...changes,
  };
  return t.run(
    v,
    fields.filter(([, x]) => typeof x === "number").map(([k]) => +v[k]),
    checked ? t.checks || [] : [],
  );
}
describe("tool examples", () => {
  it("models the four resource limits independently", () => {
    expect(run("trip-lab", {}, true).progress).toBe(1);
    expect(
      run(
        "trip-lab",
        {
          "Total budget (INR)": "0",
          "Packed (kg)": "8",
          "Hours coding daily": "6",
          "Total data (GB)": "0",
        },
        true,
      ).progress,
    ).toBe(0.5);
  });
  it("accounts for power conversion", () => {
    expect(run("power-bank-calculator").text).toContain("59.2 Wh");
    expect(() =>
      run("power-bank-calculator", { "Efficiency (%)": "101" }),
    ).toThrow();
  });
  it("allows exactly one tank without a refuel", () => {
    expect(
      run("motorcycle-trip-calculator", { "Route (km)": "250" }).text,
    ).toContain("0 planned refuels");
  });
  it("skips short months for day 31", () => {
    const t = run("cron-expression-builder", {
      Frequency: "Monthly",
      "Day of month": "31",
    });
    expect(t.text).toContain("2027-03-31");
    expect(t.text).not.toContain("2027-02");
  });
  it("rejects configuration injection and invalid ports", () => {
    expect(() =>
      run("docker-compose-generator", { Image: "x\nports: []" }),
    ).toThrow();
    expect(() =>
      run("docker-compose-generator", { "Host port": "65536" }),
    ).toThrow();
  });
  it("handles negative Unix time", () => {
    expect(run("unix-timestamp-converter", { Timestamp: "-1" }).text).toContain(
      "1969-12-31T23:59:59",
    );
  });
  it("does not divide by zero", () => {
    expect(() =>
      run("download-time-calculator", { "Connection (Mbps)": "0" }),
    ).toThrow();
  });
});
