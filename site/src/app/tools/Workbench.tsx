"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, useRef } from "react";
import { tools } from "@/lib/tools";
import css from "./tools.module.css";

const calculators: Record<
  string,
  { fields: [string, number][]; compute: (n: number[]) => [string, number] }
> = {
  "laptop-battery-calculator": {
    fields: [
      ["Energy (Wh)", 60],
      ["Power (W)", 12],
      ["Reserve (%)", 20],
    ],
    compute: ([e, w, r]) => {
      if (!w || r > 100)
        return ["Use positive power and a reserve up to 100%.", 0];
      const hours = (e * (1 - r / 100)) / w;
      return [
        hours.toFixed(2) + " hours · " + Math.floor(hours * 60) + " minutes",
        100 - r,
      ];
    },
  },
  "travel-backpack-calculator": {
    fields: [
      ["Limit (kg)", 7],
      ["Bag (kg)", 1],
      ["Laptop (kg)", 1.6],
      ["Accessories (kg)", 0.6],
      ["Other items (kg)", 3],
    ],
    compute: ([limit, ...items]) => {
      const sum = items.reduce((a, b) => a + b);
      return [
        sum.toFixed(2) +
          " kg packed · " +
          Math.abs(limit - sum).toFixed(2) +
          (sum > limit ? " kg over" : " kg left"),
        limit ? (sum * 100) / limit : sum ? 100 : 0,
      ];
    },
  },
  "local-ai-memory-calculator": {
    fields: [
      ["Parameters (billions)", 8],
      ["Bits per weight", 4],
      ["Memory (GiB)", 16],
      ["Reserved (GiB)", 4],
    ],
    compute: ([p, b, m, r]) => {
      if (!p || !b || !m) return ["Enter positive model and memory sizes.", 0];
      const g = (p * 1e9 * b) / 8 / 2 ** 30;
      return [
        g.toFixed(2) +
          " GiB weights · " +
          Math.abs(m - r - g).toFixed(2) +
          (m < r + g ? " GiB short" : " GiB left"),
        ((g + r) * 100) / m,
      ];
    },
  },
  "travel-budget-calculator": {
    fields: [
      ["Nights", 4],
      ["Per night (INR)", 1500],
      ["Days", 5],
      ["Per day (INR)", 600],
      ["Transport (INR)", 2000],
      ["Buffer (%)", 10],
    ],
    compute: ([n, h, d, c, t, b]) => {
      if (!Number.isInteger(n) || !Number.isInteger(d))
        return ["Use whole nights and days.", 0];
      const s = n * h + d * c + t;
      return [
        "₹" +
          (s * (1 + b / 100)).toLocaleString("en-IN", {
            maximumFractionDigits: 2,
          }) +
          " total · ₹" +
          s.toLocaleString("en-IN") +
          " before buffer",
        s ? (100 * b) / (100 + b) : 0,
      ];
    },
  },
};
const checks = [
  "Commit work and verify the local branch",
  "Install dependencies from the lockfile",
  "Save docs and a sample dataset",
  "Disconnect and start the dev server",
  "Run tests with local fixtures",
  "Reopen a backup in a separate folder",
];

function Breakdown({ slug, values }: { slug: string; values: number[] }) {
  const [a, b, c, d, e, f] = values;
  let quantities: number[], labels: string[], unit: string;
  switch (slug) {
    case "travel-budget-calculator":
      quantities = [a * b, c * d, e, ((a * b + c * d + e) * f) / 100];
      labels = ["Stay", "Daily", "Travel", "Buffer"];
      unit = "INR";
      break;
    case "laptop-battery-calculator":
      quantities = [a * (1 - c / 100), (a * c) / 100];
      labels = ["For coding", "Reserve"];
      unit = "Wh";
      break;
    case "local-ai-memory-calculator": {
      const size = (a * 1e9 * b) / 8 / 2 ** 30;
      quantities = [size, d, Math.max(0, c - size - d)];
      labels = ["Weights", "Reserved", "Free"];
      unit = "GiB";
      break;
    }
    default:
      quantities = [b, c, d, e];
      labels = ["Bag", "Laptop", "Accessories", "Other"];
      unit = "kg";
  }
  const max = Math.max(...quantities);
  if (!max) return null;
  return (
    <dl className={css.chart}>
      {quantities.map((q, i) => (
        <div key={labels[i]}>
          <dt>{labels[i]}</dt>
          <dd>
            {Number(q.toFixed(2)).toLocaleString("en-IN")} {unit}
          </dd>
          <div aria-hidden className={css.track}>
            <span style={{ transform: "scaleX(" + q / max + ")" }} />
          </div>
        </div>
      ))}
    </dl>
  );
}
function Readout({ value, percent }: { value: string; percent?: number }) {
  return (
    <div className={css.screen} role="status">
      <div className={css.bar} aria-hidden>
        <i key={value} style={{ width: Math.min(100, percent ?? 100) + "%" }} />
      </div>
      <pre>{value}</pre>
    </div>
  );
}
function Lookup({ stations }: { stations: boolean }) {
  const [rows, set] = useState<string[][]>(
      stations
        ? [
            ["NDLS", "NEW DELHI", "Central", "Delhi", "नई दिल्ली", "નઈ દિલ્લી"],
            ["AGC", "AGRA CANTT", "", "Uttar Pradesh", "", ""],
          ]
        : [
            ["CA", "Canada", "CAN", "+1"],
            ["US", "United States", "USA", "+1"],
            ["IN", "India", "IND", "+91"],
          ],
    ),
    [ready, loaded] = useState(false),
    [failed, fail] = useState(false),
    [q, query] = useState(stations ? "NDLS" : "+1");
  useEffect(() => {
    const controller = new AbortController();
    fetch(stations ? "/tools/stations.json" : "/tools/countries.json", {
      signal: controller.signal,
    })
      .then((r) => r.json())
      .then((data) => {
        set(data);
        loaded(true);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail(true);
      });
    return () => controller.abort();
  }, [stations]);
  const term = q.trim().toLowerCase(),
    results = rows
      .flatMap((row) => {
        const fields = (stations ? [row[0], row[1], row[4], row[5]] : row).map(
          (x) => x.toLowerCase(),
        );
        const rank = fields.includes(term)
          ? 0
          : fields.some((v) => v.startsWith(term))
            ? 1
            : fields.some((v) => v.includes(term))
              ? 2
              : 3;
        return rank === 3 ? [] : [{ row, rank }];
      })
      .sort((a, b) => a.rank - b.rank);
  return (
    <>
      <label>
        {stations ? "Station name or code" : "Country, ISO or prefix"}
        <input
          type="search"
          value={q}
          onChange={(e) => query(e.target.value)}
        />
      </label>
      <Readout
        value={
          failed
            ? "Directory unavailable. Showing sample records only."
            : !ready
              ? "Sample records / Loading directory..."
              : !term
                ? "Enter a search"
                : results.length +
                  (results.length === 1 ? " match" : " matches") +
                  (results.length > 20 ? " · first 20 shown" : "")
        }
      />
      {term &&
        results.slice(0, 20).map(({ row: [a, b, c, d] }, i) => (
          <p key={a + b + i} className={css.row}>
            <strong>{a}</strong> / {b} · {[c, d].filter(Boolean).join(", ")}
          </p>
        ))}
    </>
  );
}
function convert(date: string, from: string, to: string) {
  const instant = Date.parse(date + "Z");
  if (!Number.isFinite(instant)) return "Choose a valid date and time.";
  const fmt = new Intl.DateTimeFormat("sv-SE", {
    timeZone: from,
    dateStyle: "short",
    timeStyle: "short",
  });
  const matches = new Set<number>();
  for (const day of [-1, 0, 1]) {
    const sample = instant + 86400000 * day;
    const offset =
      Date.parse(fmt.format(sample).replace(" ", "T") + "Z") - sample;
    const utc = instant - offset;
    if (Number.isFinite(utc) && fmt.format(utc) === date.replace("T", " "))
      matches.add(utc);
  }
  const display = new Intl.DateTimeFormat("en-GB", {
    timeZone: to,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "shortOffset",
  });
  return (
    [...matches].map((x) => display.format(x)).join("\n") ||
    "This time does not exist in the source zone. Choose another time."
  );
}
function Clock() {
  const [date, setDate] = useState("2027-01-15T09:00"),
    [from, setFrom] = useState("Asia/Kolkata"),
    [to, setTo] = useState("Europe/London");
  const [zones, setZones] = useState(["Asia/Kolkata", "Europe/London", "UTC"]),
    [result, show] = useState("");
  useEffect(() => {
    setZones([
      ...new Set([
        "UTC",
        "Asia/Kolkata",
        ...(Intl.supportedValuesOf?.("timeZone") ?? [
          "Europe/London",
          "America/New_York",
          "Australia/Sydney",
          "Asia/Tokyo",
        ]),
      ]),
    ]);
  }, []);
  useEffect(() => show(convert(date, from, to)), [date, from, to]);
  return (
    <>
      <label>
        Source date and time
        <input
          type="datetime-local"
          min="2000-01-01T00:00"
          max="2099-12-31T23:59"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>
      {[from, to].map((z, i) => (
        <label key={i}>
          {i ? "To" : "From"}
          <select
            value={z}
            onChange={(e) => (i ? setTo : setFrom)(e.target.value)}
          >
            {zones.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </label>
      ))}
      <Readout value={result} />
      {result.match(/\d{2}:\d{2}/g)?.map((time, i) => (
        <div aria-hidden className={css.clock} key={i}>
          <span>00</span>
          <div aria-hidden>
            <i
              style={{
                left:
                  ((Number(time.slice(0, 2)) + Number(time.slice(3)) / 60) *
                    100) /
                    24 +
                  "%",
              }}
            />
          </div>
          <span>24</span>
        </div>
      ))}
    </>
  );
}
function Panel({ slug, initial }: { slug: string; initial?: string[] }) {
  const calc = calculators[slug];
  const [values, set] = useState(
      () => initial ?? calc?.fields.map((f) => String(f[1])) ?? [],
    ),
    [text, update] = useState(
      slug === "json-formatter" ? '{"city":"Delhi","days":2}' : "trip-notes",
    ),
    [mode, choose] = useState("Branch"),
    [done, tick] = useState<string[]>([]);
  if (calc) {
    const [value, percent] = values.some(
      (v) => !v || !Number.isFinite(+v) || +v < 0 || +v > 1e9,
    )
      ? (["Enter values between 0 and 1 billion.", 0] as const)
      : calc.compute(values.map(Number));
    return (
      <>
        <div className={css.fields}>
          {calc.fields.map(([label], i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min="0"
                step="any"
                value={values[i]}
                onChange={(e) =>
                  set(values.map((v, j) => (i === j ? e.target.value : v)))
                }
              />
            </label>
          ))}
        </div>
        <Readout value={value} percent={percent} />
        <small>
          {
            (
              {
                "laptop-battery-calculator": "Available battery",
                "travel-backpack-calculator": "Bag capacity used",
                "local-ai-memory-calculator": "Reserved memory and weights",
                "travel-budget-calculator": "Buffer share of total",
              } as Record<string, string>
            )[slug]
          }
        </small>
        {/^[0-9₹]/.test(value) && (
          <Breakdown slug={slug} values={values.map(Number)} />
        )}
      </>
    );
  }
  if (slug === "timezone-converter") return <Clock />;
  if (slug.endsWith("-finder"))
    return <Lookup stations={slug.startsWith("railway")} />;
  if (slug === "offline-development-checklist") {
    const file = checks
      .map((x) => (done.includes(x) ? "[x] " : "[ ] ") + x)
      .join("\n");
    return (
      <>
        {checks.map((x) => (
          <label key={x}>
            <input
              type="checkbox"
              checked={done.includes(x)}
              onChange={(e) =>
                tick(
                  e.target.checked ? [...done, x] : done.filter((y) => y !== x),
                )
              }
            />{" "}
            {x}
          </label>
        ))}
        <Readout
          value={
            done.length +
            " / " +
            checks.length +
            (done.length === checks.length ? " complete" : " checked")
          }
          percent={(100 * done.length) / checks.length}
        />
        <a
          download="offline-checks.txt"
          href={"data:text/plain;charset=utf-8," + encodeURIComponent(file)}
        >
          Download checklist ↓
        </a>
      </>
    );
  }
  if (slug === "json-formatter") {
    let output;
    let invalid = false;
    try {
      output = JSON.stringify(
        JSON.parse(text),
        null,
        mode === "Compact" ? 0 : 2,
      );
      if (output.length > 500000) {
        invalid = true;
        output = "Output too large. Use compact mode.";
      }
    } catch (e) {
      invalid = true;
      output = e instanceof Error ? e.message : "Invalid JSON";
    }
    return (
      <>
        <label>
          JSON input
          <textarea
            maxLength={50000}
            rows={5}
            value={text}
            onChange={(e) => update(e.target.value)}
          />
        </label>
        <label>
          Output style
          <select
            value={mode === "Compact" ? mode : "Indented"}
            onChange={(e) => choose(e.target.value)}
          >
            <option>Indented</option>
            <option>Compact</option>
          </select>
        </label>
        <div data-invalid={invalid}>
          <Readout value={output} />
        </div>
      </>
    );
  }
  const valid = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(text);
  return (
    <>
      <label>
        Task
        <select value={mode} onChange={(e) => choose(e.target.value)}>
          <option>Branch</option>
          <option>Worktree</option>
          <option>Bundle</option>
        </select>
      </label>
      <label>
        Short name
        <input value={text} onChange={(e) => update(e.target.value)} />
      </label>
      <Readout
        value={
          !valid
            ? "Use up to 64 letters, digits, underscores or hyphens. Start with a letter or digit."
            : mode === "Branch"
              ? "git switch -c " + text
              : mode === "Worktree"
                ? "git worktree add -b " + text + " ../" + text
                : "git bundle create ../" + text + ".bundle --all"
        }
      />
    </>
  );
}
const Lab = dynamic(() => import("./Lab"));
const Studio = dynamic(() => import("./Studio"));
const Planner = dynamic(() => import("./Planner"));
const Utilities = dynamic(() => import("./Utilities"));
const formats: Record<string, string> = {
  "json-to-csv": "table.csv",
  "markdown-table": "table.md",
  "css-grid-playground": "grid.css",
  "flexbox-playground": "flex.css",
  "battery-benchmark": "runs.csv",
  "json-tree-explorer": "tree.json",
  "sql-playground": "rows.tsv",
  "csv-to-json": "output.json",
  "json-to-typescript": "record.ts",
  "gitignore-generator": ".gitignore",
  "docker-compose-generator": "compose.yaml",
  "sql-formatter": "query.sql",
  "json-formatter": "output.json",
  "markdown-preview": "note.md",
};
export default function Workbench({ slug }: { slug: string }) {
  const [reset, restart] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const [message, notify] = useState("");
  const shareable = [
    "laptop-battery-calculator",
    "travel-backpack-calculator",
    "local-ai-memory-calculator",
    "travel-budget-calculator",
  ].includes(slug);
  useEffect(() => {
    if (!shareable) return;
    const values = new URLSearchParams(location.hash.slice(1)).getAll("v");
    if (
      values.length !== calculators[slug]?.fields.length ||
      values.some((x) => !/^\d{1,9}(\.\d{1,6})?$/.test(x))
    )
      return;
    setShared(values);
  }, [shareable, slug]);
  const [shared, setShared] = useState<string[]>();

  async function share() {
    const params = new URLSearchParams();
    panel.current
      ?.querySelectorAll<HTMLInputElement>('input[type="number"]')
      .forEach((el) => params.append("v", el.value));
    try {
      await navigator.clipboard.writeText(
        location.origin + location.pathname + "#" + params.toString(),
      );
      notify("Link copied with numeric values");
    } catch {
      notify("Clipboard unavailable.");
    }
  }
  const index = tools.findIndex((t) => t.slug === slug);
  const Body =
    index >= 41
      ? Lab
      : index >= 31
        ? Studio
        : index < 10
          ? Panel
          : [
                "csv-to-json",
                "csv-validator",
                "json-to-typescript",
                "npm-dependency-analyzer",
                "markdown-preview",
                "sql-formatter",
              ].includes(slug)
            ? Utilities
            : Planner;
  async function exportResult(copy: boolean) {
    const root = panel.current!;
    const result =
      slug === "markdown-preview"
        ? root.querySelector("textarea")?.value
        : (root.querySelector<HTMLElement>("[data-result]")?.dataset.result ??
          root.querySelector<HTMLElement>("[role=status]")?.innerText);
    if (root.querySelector("[data-invalid=true]")) {
      notify("Fix the input before exporting.");
      return;
    }
    if (!result) {
      notify("Enter data first.");
      return;
    }
    const full =
      slug === "trip-lab"
        ? Array.from(root.querySelectorAll("label"))
            .flatMap((l) => {
              const el = l.querySelector<HTMLInputElement | HTMLSelectElement>(
                "input,select",
              );
              return el && el.type !== "checkbox"
                ? [l.firstChild?.textContent + " = " + el.value]
                : [];
            })
            .join("\n") +
          "\n\n" +
          result
        : result;
    if (copy) {
      try {
        await navigator.clipboard.writeText(full);
        notify("Copied");
      } catch {
        notify("Select the result to copy manually.");
      }
      return;
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([full], { type: "text/plain" }));
    a.download = formats[slug] || slug + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    notify("Download requested");
  }
  return (
    <section
      ref={panel}
      onChange={() => notify("")}
      data-tool={slug}
      className={css.panel}
      aria-label="Interactive tool"
    >
      <div className={css.controls}>
        <span>
          LOCAL /{" "}
          {String(tools.findIndex((t) => t.slug === slug) + 1).padStart(2, "0")}
        </span>
        <button
          onClick={() => {
            notify("");
            if (slug === "trip-lab")
              history.replaceState(null, "", location.pathname);
            restart(reset + 1);
          }}
        >
          Reset ↺
        </button>
      </div>
      {shareable ? (
        <Panel
          key={reset + ":" + shared?.join(",")}
          slug={slug}
          initial={reset ? undefined : shared}
        />
      ) : (
        <Body key={reset} slug={slug} />
      )}
      <div className={css.actions}>
        <button onClick={() => exportResult(true)}>Copy result</button>
        {shareable && <button onClick={share}>Copy link with values</button>}
        {slug !== "offline-development-checklist" && (
          <button data-export onClick={() => exportResult(false)}>
            Download ↓
          </button>
        )}
        <small aria-live="polite">{message}</small>
      </div>
    </section>
  );
}
