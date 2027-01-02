"use client";
import { useEffect, useState, type ReactNode } from "react";
import css from "./tools.module.css";
import Query from "./Query";
type Props = { slug: string };
export default function Studio({ slug }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <fieldset style={{ minWidth: 0 }} disabled={!ready}>
      <Interactive slug={slug} />
    </fieldset>
  );
}
function Interactive({ slug }: Props) {
  switch (slug) {
    case "git-branch-visualizer":
      return <Branches />;
    case "offline-development-simulator":
      return <Offline />;
    case "api-response-visualizer":
      return <Api />;
    case "json-tree-explorer":
      return <Tree />;
    case "regex-playground":
    case "sql-playground":
      return <Query sql={slug === "sql-playground"} />;
    case "packing-optimizer":
      return <Pack />;
    default:
      return <Estimate slug={slug} />;
  }
}
function Result({
  text,
  children,
  error = false,
}: {
  text: string;
  children?: ReactNode;
  error?: boolean;
}) {
  return (
    <div data-invalid={error} className={css.screen}>
      <div className={css.preview} key={text}>
        {children}
      </div>
      <div role="status">
        <pre>{text}</pre>
      </div>
    </div>
  );
}
function Bars({ rows }: { rows: [string, number][] }) {
  const max = Math.max(...rows.map((r) => r[1]), 1);
  return (
    <dl className={css.chart}>
      {rows.map(([label, n]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{+n.toFixed(2)}</dd>
          <div className={css.track}>
            <span style={{ transform: "scaleX(" + n / max + ")" }} />
          </div>
        </div>
      ))}
    </dl>
  );
}
function Offline() {
  const [online, connect] = useState(true),
    [cache, save] = useState(false),
    [queue, set] = useState(0),
    [log, record] = useState("Start online with a clean checkout.");
  return (
    <>
      <div className={css.actions}>
        <button
          onClick={() => {
            connect(!online);
            record(online ? "Connection lost" : "Connected. Sync when ready.");
          }}
        >
          {online ? "Disconnect" : "Reconnect"}
        </button>
        <button
          onClick={() => {
            if (online) save(true);
            record(online ? "Dependencies cached" : "Cache needs a connection");
          }}
        >
          Cache dependencies
        </button>
        <button
          onClick={() => {
            if (cache) set(queue + 1);
            record(
              cache
                ? "Tests passed. Commit queued."
                : "Missing dependencies. Cache while online.",
            );
          }}
        >
          Test and commit
        </button>
        <button
          onClick={() => {
            if (online) set(0);
            record(
              online
                ? "Synced " + queue + " commits"
                : "Offline. Changes remain local.",
            );
          }}
        >
          Sync
        </button>
      </div>
      <Result
        text={[
          online ? "Online" : "Offline",
          cache ? "Cache ready" : "Cold cache",
          queue + " pending",
          log,
        ].join("\n")}
      >
        <Bars
          rows={[
            ["Connection", +online],
            ["Local cache", +cache],
            ["Outbox", queue],
          ]}
        />
      </Result>
    </>
  );
}
function Branches() {
  const [branch, switchTo] = useState(1),
    [nodes, update] = useState([{ lane: 0, parents: [] as number[] }]);
  const heads = [0, 1].map((l) =>
    Math.max(0, nodes.map((x) => x.lane).lastIndexOf(l)),
  );
  function contains(id: number, target: number): boolean {
    return id === target || nodes[id].parents.some((p) => contains(p, target));
  }
  function add(merge: boolean) {
    update([
      ...nodes,
      { lane: branch, parents: merge ? heads : [heads[branch]] },
    ]);
  }
  const x = (i: number) => (nodes[i].lane ? 184 : 92),
    y = (i: number) => 27 + i * 38;
  return (
    <>
      <div className={css.actions}>
        <button onClick={() => switchTo(1 - branch)}>
          Switch to {branch ? "main" : "feature"}
        </button>
        <button disabled={nodes.length >= 24} onClick={() => add(false)}>
          Commit
        </button>
        <button
          disabled={
            !!branch || contains(heads[0], heads[1]) || nodes.length >= 24
          }
          onClick={() => add(true)}
        >
          Merge feature
        </button>
      </div>
      <svg
        viewBox={"0 0 300 " + (nodes.length * 38 + 20)}
        className={css.graph}
        aria-hidden
      >
        {nodes.map((n, i) => (
          <g key={i}>
            {n.parents.map((p) => (
              <path
                key={p}
                className={css.trace}
                pathLength={1}
                stroke={n.lane ? "var(--accent-cyan)" : "var(--lime)"}
                strokeWidth="2"
                fill="none"
                d={
                  "M" +
                  x(p) +
                  " " +
                  y(p) +
                  " Q" +
                  x(p) +
                  " " +
                  y(i) +
                  " " +
                  x(i) +
                  " " +
                  y(i)
                }
              />
            ))}
            <circle
              cx={x(i)}
              cy={y(i)}
              r="6"
              fill={n.lane ? "var(--accent-cyan)" : "var(--lime)"}
            />
            <text
              textAnchor={n.lane ? "start" : "end"}
              x={x(i) + (n.lane ? 12 : -12)}
              y={y(i) + 5}
              fill="currentColor"
              fontSize="12"
            >
              c{i} {n.lane ? "feature" : "main"}
            </text>
          </g>
        ))}
      </svg>
      <Result
        text={
          "HEAD " +
          (branch ? "feature" : "main") +
          " · main c" +
          heads[0] +
          " / feature c" +
          heads[1] +
          "\n" +
          nodes
            .map(
              (n, i) =>
                "c" +
                i +
                " " +
                (n.lane ? "feature" : "main") +
                " ← " +
                (n.parents.map((p) => "c" + p).join(" + ") || "root"),
            )
            .join("\n") +
          (nodes.length === 24 ? "\nReset for a fresh graph." : "")
        }
      />
    </>
  );
}
function Api() {
  const [code, set] = useState("200"),
    [delay, change] = useState(300),
    [id, send] = useState(1);
  const payload: Record<string, string> = {
    "200": '{"city":"Leh","km":112}',
    "404": '{"error":"Unknown stop"}',
    "429": '{"error":"Slow down"}',
    "503": '{"error":"Unavailable"}',
  };
  return (
    <>
      <label>
        HTTP status
        <select value={code} onChange={(e) => set(e.target.value)}>
          {Object.keys(payload).map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      </label>
      <label>
        Round trip {delay} ms
        <input
          type="range"
          min="100"
          max="2000"
          step="100"
          value={delay}
          onChange={(e) => change(+e.target.value)}
        />
      </label>
      <button onClick={() => send(id + 1)}>Replay request</button>
      <Result
        text={
          "GET /legs/1 · " +
          delay +
          " ms\nHTTP " +
          code +
          "\nContent-Type: application/json\n" +
          (code === "429" ? "Retry-After: 30\n" : "") +
          "\n" +
          payload[code]
        }
      >
        <svg key={id} viewBox="0 0 320 96" aria-hidden>
          <text x="10" y="22" fill="currentColor">
            Client
          </text>
          <text x="254" y="22" fill="currentColor">
            Server
          </text>
          <path
            className={css.trace}
            style={{ animationDuration: delay + "ms" }}
            pathLength={1}
            d="M25 40H288V76H25"
            stroke="var(--lime)"
            strokeWidth="3"
            fill="none"
          />
          <path
            d="M275 32L288 40 275 48M38 68L25 76 38 84"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      </Result>
    </>
  );
}
function NodeView({
  name,
  value,
  depth = 0,
}: {
  name: string;
  value: unknown;
  depth?: number;
}) {
  const [open, set] = useState(depth === 0);
  if (value === null || typeof value !== "object")
    return (
      <div>
        {name} = {JSON.stringify(value)}
      </div>
    );
  const entries = Object.entries(value);
  return (
    <details open={open} onToggle={(e) => set(e.currentTarget.open)}>
      <summary>
        {name} · {Array.isArray(value) ? "Array" : "Object"} ({entries.length})
      </summary>
      {open &&
        entries.map(([k, v]) => (
          <NodeView key={k} name={k} value={v} depth={depth + 1} />
        ))}
    </details>
  );
}
function Tree() {
  const [raw, set] = useState(
    '{"stops":[{"city":"Leh"},{"city":"Diskit"}],"return":true}',
  );
  let data,
    err = "";
  try {
    data = JSON.parse(raw);
    if (JSON.stringify(data).length > 32000) throw Error();
  } catch {
    err = "Invalid JSON or excessive depth.";
  }
  return (
    <>
      <label>
        JSON response
        <textarea
          rows={5}
          maxLength={32000}
          value={raw}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <Result text={err || JSON.stringify(data)} error={!!err}>
        {!err && <NodeView name="$" value={data} />}
      </Result>
    </>
  );
}
function Fields({
  labels,
  values,
  set,
}: {
  labels: string[];
  values: string[];
  set: (v: string[]) => void;
}) {
  return (
    <div className={css.fields}>
      {labels.map((l, i) => (
        <label key={l}>
          {l}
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
  );
}
const invalid = (v: string[]) =>
  v.some(
    (x) =>
      !x ||
      !Number.isFinite(+x) ||
      +x < 0 ||
      +x > 1e7 ||
      (+x > 0 && +x < 0.0001),
  );
function Pack() {
  const names = ["Charger", "Headset", "Monitor", "Camera", "Stand"];
  const [v, set] = useState([
      "3000",
      "2100",
      "200",
      "160",
      "750",
      "500",
      "120",
    ]),
    [points, rate] = useState(["5", "4", "2", "3", "1"]);
  const [limit, base, ...weights] = v.map(Number);
  let best = 0,
    score = 0,
    mass = base;
  for (let m = 1; m < 32; m++) {
    const sum = (nums: number[]) =>
      nums.reduce((a, b, i) => a + ((m >> i) & 1 ? b : 0), 0);
    const kg = base + sum(weights),
      s = sum(points.map(Number));
    if (kg <= limit && (s > score || (s === score && kg < mass))) {
      best = m;
      score = s;
      mass = kg;
    }
  }
  const err = invalid([...v, ...points]) || !limit;
  const selected = names.filter((_, i) => (best >> i) & 1);
  return (
    <>
      <Fields
        labels={[
          "Limit (g)",
          "Bag + essentials (g)",
          ...names.map((n) => n + " (g)"),
        ]}
        values={v}
        set={set}
      />
      <p>
        Higher points give an accessory more priority. Put required equipment in
        essentials.
      </p>
      <Fields
        labels={names.map((n) => n + " priority")}
        values={points}
        set={rate}
      />
      <Result
        error={err}
        text={
          err
            ? "Check weights and priority. Use a positive limit."
            : mass > limit
              ? "Essentials exceed limit by " + (mass - limit) + " g"
              : mass +
                " g packed · " +
                (limit - mass) +
                " g free\nPack: " +
                (selected.join(", ") || "Essentials only") +
                "\nPriority: " +
                score
        }
      >
        {!err && (
          <Bars
            rows={[
              ["Essentials", base],
              ...selected.map((n): [string, number] => [
                n,
                weights[names.indexOf(n)],
              ]),
            ]}
          />
        )}
      </Result>
    </>
  );
}
const estimates: Record<string, [string[], number[]]> = {
  "internet-speed-calculator": [
    [
      "Download (MB)",
      "Upload (MB)",
      "Transfer window (min)",
      "Calls",
      "Mbps per call",
      "Headroom (%)",
    ],
    [300, 60, 10, 1, 2, 20],
  ],
  "motorcycle-fuel-range": [
    ["Tank (L)", "Reserve (L)", "Mileage (km/L)", "Distance (km)"],
    [12, 2, 30, 640],
  ],
  "nomad-destination-comparator": [
    [
      "A rent",
      "B rent",
      "A Mbps",
      "B Mbps",
      "A overlap (h)",
      "B overlap (h)",
      "Rent weight",
      "Speed weight",
      "Overlap weight",
    ],
    [20000, 25000, 25, 50, 6, 3, 4, 2, 4],
  ],
};
function Estimate({ slug }: Props) {
  const [labels, defaults] = estimates[slug],
    [v, set] = useState(defaults.map(String)),
    [names, rename] = useState(["Stay A", "Stay B"]);
  const [a, b, c, d, e, f, g, h, i] = v.map(Number);
  let err = invalid(v),
    text = "",
    rows: [string, number][] = [];
  if (slug === "internet-speed-calculator") {
    err ||= !c || !Number.isInteger(d);
    rows = [
      ["Download Mbps", ((a * 8) / (60 * c) + d * e) * (1 + f / 100)],
      ["Upload Mbps", ((b * 8) / (60 * c) + d * e) * (1 + f / 100)],
    ];
  } else if (slug === "motorcycle-fuel-range") {
    err ||= a <= b || !c;
    const range = (a - b) * c;
    rows = [
      ["Usable range (km)", range],
      ["Journey (km)", d],
    ];
    text =
      "Minimum refill stops: " +
      Math.max(0, Math.ceil(d / range - 1)) +
      " · " +
      (d / c).toFixed(2) +
      " L used\n";
  } else {
    err ||=
      !a ||
      !b ||
      e > 24 ||
      f > 24 ||
      !(g + h + i) ||
      names.some((x) => !x.trim());
    const score = (rent: number, speed: number, hours: number) =>
      (100 *
        ((g * Math.min(a, b)) / rent +
          h * (Math.max(c, d) ? speed / Math.max(c, d) : 1) +
          i * (Math.max(e, f) ? hours / Math.max(e, f) : 1))) /
      (g + h + i);
    rows = [
      ["A · " + names[0], score(a, c, e)],
      ["B · " + names[1], score(b, d, f)],
    ];
    text = "Weighted points out of 100\n";
  }
  return (
    <>
      {i !== undefined && (
        <>
          <p>Use the same currency and rental period for both stays.</p>
          {names.map((n, j) => (
            <label key={j}>
              Place {j ? "B" : "A"}
              <input
                maxLength={45}
                value={n}
                onChange={(e) =>
                  rename(names.map((x, k) => (k === j ? e.target.value : x)))
                }
              />
            </label>
          ))}
        </>
      )}
      <Fields labels={labels} values={v} set={set} />
      <Result
        error={err}
        text={
          err
            ? "Check all fields. " +
              (i !== undefined
                ? "Use positive rent, at least one weight and at most 24 hours."
                : f !== undefined
                  ? "Use a positive time and whole calls."
                  : "Tank must exceed reserve. Enter positive mileage.")
            : text + rows.map(([k, n]) => k + " " + n.toFixed(2)).join("\n")
        }
      >
        {!err && slug === "motorcycle-fuel-range" && (
          <svg className={css.range} viewBox="0 0 320 78" aria-hidden>
            <path
              fill="none"
              stroke="var(--atlas-line)"
              strokeWidth="2"
              d="M10 55L57 24 84 33 132 9 167 33 206 25 245 46 277 31 310 55"
            />
            <path d="M10 59H310" stroke="var(--accent-cyan)" strokeWidth="3" />
            <path
              d={"M10 59h" + 300 * Math.min(1, rows[0][1] / (d || 1))}
              stroke="var(--lime)"
              strokeWidth="4"
              pathLength={1}
              key={text}
              className={css.trace}
            />
            {Array.from(
              {
                length: Math.min(
                  12,
                  Math.max(0, Math.ceil(d / rows[0][1]) - 1),
                ),
              },
              (_, j) => (
                <circle
                  key={j}
                  cx={10 + (300 * (j + 1) * rows[0][1]) / d}
                  cy="59"
                  r="4"
                  fill="var(--paper)"
                />
              ),
            )}
          </svg>
        )}
        {!err && <Bars rows={rows} />}
      </Result>
    </>
  );
}
