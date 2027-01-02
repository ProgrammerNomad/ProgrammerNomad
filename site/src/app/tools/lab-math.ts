export function diff(a: unknown, b: unknown, path = "", depth = 0): string[] {
  if (depth > 60) throw Error("Use at most 60 levels.");
  if (a === b) return [];
  if (
    a &&
    b &&
    typeof a === "object" &&
    typeof b === "object" &&
    Array.isArray(a) === Array.isArray(b)
  ) {
    const l = a as Record<string, unknown>,
      r = b as Record<string, unknown>;
    return [...new Set([...Object.keys(l), ...Object.keys(r)])].flatMap((k) => {
      const p = path + "/" + k.replaceAll("~", "~0").replaceAll("/", "~1");
      return !Object.hasOwn(l, k)
        ? ["+ " + p + " " + JSON.stringify(r[k])]
        : !Object.hasOwn(r, k)
          ? ["- " + p + " " + JSON.stringify(l[k])]
          : diff(l[k], r[k], p, depth + 1);
    });
  }
  return [
    (path || "(root)") + " " + JSON.stringify(a) + " → " + JSON.stringify(b),
  ];
}
export function cron(expr: string, start: string) {
  const parts = expr.trim().split(/\s+/);
  const date = new Date(start + "T00:00:00Z");
  if (parts.length !== 5 || !Number.isFinite(+date))
    throw Error("Enter five numeric cron fields and a date.");
  const fields = parts.map((field, i) => {
    const lo = [0, 0, 1, 1, 0][i],
      hi = [59, 23, 31, 12, 7][i],
      set = new Set<number>();
    for (const part of field.split(",")) {
      const m = /^(\*|\d+)(?:-(\d+))?(?:\/(\d+))?$/.exec(part);
      if (!m || (m[1] === "*" && m[2])) throw Error("Check field " + (i + 1));
      const from = m[1] === "*" ? lo : +m[1],
        to = m[2] ? +m[2] : m[1] === "*" || m[3] ? hi : from,
        step = Number(m[3] ?? 1);
      if (from < lo || to > hi || to < from || !step)
        throw Error("Out of range in field " + (i + 1));
      for (let j = from; j <= to; j += step)
        set.add(i === 4 && j === 7 ? 0 : j);
    }
    return [...set].sort((a, b) => a - b);
  });
  const [min, hour, day, month, weekday] = fields,
    runs: string[] = [];
  const days = Array.from({ length: 42 }, (_, i) => {
    const d = new Date(+date + i * 86400000),
      iso = d.toISOString().slice(0, 10),
      dom = day.includes(d.getUTCDate()),
      dow = weekday.includes(d.getUTCDay());
    const active =
      month.includes(d.getUTCMonth() + 1) &&
      (parts[2].startsWith("*") || parts[4].startsWith("*")
        ? dom && dow
        : dom || dow);
    if (active && runs.length < 8)
      for (const h of hour)
        for (const m of min)
          if (runs.length < 8)
            runs.push(
              iso +
                " " +
                String(h).padStart(2, "0") +
                ":" +
                String(m).padStart(2, "0"),
            );
    return { iso, active };
  });
  return {
    days,
    runs,
    count: days.filter((d) => d.active).length * hour.length * min.length,
  };
}
export function settle(paid: number[]) {
  const sum = paid.reduce((a, b) => a + b, 0),
    net = paid.map(
      (n, i) =>
        n - Math.floor(sum / paid.length) - Number(i < sum % paid.length),
    );
  const transfers: string[] = [];
  for (let i = 0; i < net.length; i++)
    for (let j = 0; j < net.length; j++) {
      const amount = Math.min(-net[i], net[j]);
      if (amount > 0) {
        net[i] += amount;
        net[j] -= amount;
        transfers.push(
          "Rider " +
            (i + 1) +
            " → Rider " +
            (j + 1) +
            " ₹" +
            (amount / 100).toFixed(2),
        );
      }
    }
  return transfers;
}
export function clock(minutes: number) {
  const n = Math.round(minutes);
  return (
    (n >= 1440 ? "Day " + (1 + Math.floor(n / 1440)) + " · " : "") +
    String(Math.floor(n / 60) % 24).padStart(2, "0") +
    ":" +
    String(n % 60).padStart(2, "0")
  );
}
