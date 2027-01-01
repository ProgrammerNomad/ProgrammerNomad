"use client";
import { useState } from "react";
import {
  Braces,
  GitBranch,
  Box,
  Laptop,
  CloudOff,
  Smartphone,
  Cpu,
  Receipt,
  MapPin,
  GitPullRequest,
  ArrowRight,
} from "lucide-react";
import css from "./DeveloperLab.module.css";
import style from "./Workshop.module.css";

const scenarios = {
  web: {
    title: "Cold reload",
    icon: CloudOff,
    labels: ["Browser", "Local API", "Data"],
    steps: [
      [
        "Remote API",
        "Online page, offline request",
        "The shell opens. The remote call fails and the list stays empty.",
        1,
      ],
      [
        "Local fixture",
        "Two local legs",
        "The browser reads /api/legs on this machine. Total distance is 30 km.",
        -1,
      ],
      [
        "Stop server",
        "Connection refused",
        "A local server still has to run. Restart it before reloading.",
        0,
      ],
    ],
  },
  kit: {
    title: "Portable workspace",
    icon: Laptop,
    labels: ["Runtime", "Packages", "Test"],
    steps: [
      [
        "Bare laptop",
        "Missing runtime",
        "A folder of code alone cannot run Node.",
        0,
      ],
      [
        "Code only",
        "Dependency missing",
        "Node works. Restore the correct packages on this machine.",
        1,
      ],
      [
        "Prepared",
        "Ready for the train",
        "The local test passes with the network off. Check the build separately.",
        -1,
      ],
    ],
  },
  docker: {
    title: "Container rehearsal",
    icon: Box,
    labels: ["Archive", "Local image", "Container"],
    steps: [
      [
        "Archive only",
        "Missing local image",
        "The tar file exists but the engine has not loaded it.",
        1,
      ],
      [
        "Load",
        "Ready to start",
        "The image is available. The process has not run yet.",
        2,
      ],
      [
        "Run offline",
        "Exit code 0",
        "The isolated shell adds 18 and 12. Output is 30. The temporary container exits.",
        -1,
      ],
    ],
  },
  site: {
    title: "Trace a page",
    icon: Braces,
    labels: ["Content", "Route", "Discovery"],
    steps: [
      [
        "Draft",
        "Private draft",
        "Published is false. The public route and sitemap skip the entry.",
        1,
      ],
      [
        "Article",
        "Public writing",
        "A validated MDX article supplies the page, canonical URL and sitemap entry.",
        -1,
      ],
      [
        "Private repo",
        "Hidden project",
        "The public repository list gates the project even when the local file remains.",
        1,
      ],
    ],
  },
  oss: {
    title: "Change review",
    icon: GitPullRequest,
    labels: ["Reproduce", "Patch", "Review"],
    steps: [
      [
        "Issue",
        "A missing first row",
        "Start with the smallest failing input. Keep the original issue open.",
        1,
      ],
      [
        "Patch",
        "A local regression test",
        "The parser keeps both rows. Remote checks and review are pending.",
        2,
      ],
      [
        "Review",
        "Ready for a maintainer",
        "Attach the before and after output. The maintainer decides whether to merge.",
        -1,
      ],
    ],
  },
} as const;
const tools = {
  git: [GitBranch, "Branch history"],
  dashboard: [MapPin, "Journey dashboard"],
  flutter: [Smartphone, "Flutter screen preview"],
  ai: [Cpu, "Model memory estimate"],
  expense: [Receipt, "Day budget"],
} as const;
type Kind = keyof typeof scenarios | keyof typeof tools;
function Choices({
  items,
  value,
  select,
}: {
  items: readonly string[];
  value: number;
  select: (i: number) => void;
}) {
  return (
    <div className={css.buttons}>
      {items.map((item, i) => (
        <button
          key={item}
          type="button"
          aria-pressed={i === value}
          onClick={() => select(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
function Trace({ kind }: { kind: keyof typeof scenarios }) {
  const [index, set] = useState(0);
  const { steps, labels } = scenarios[kind];
  const [, heading, detail, stop] = steps[index];
  return (
    <>
      <Choices items={steps.map((s) => s[0])} value={index} select={set} />
      <div key={index} className={style.trace}>
        {labels.map((label, i) => (
          <div
            key={label}
            style={{ animationDelay: i * 125 + "ms" }}
            data-status={
              stop < 0 || i < stop ? "ok" : stop === i ? "stop" : "wait"
            }
          >
            <span>{stop < 0 || i < stop ? "✓" : stop === i ? "Ⅱ" : "…"}</span>
            {label}
            {i < 2 && <ArrowRight />}
          </div>
        ))}
      </div>
      <output>
        <b>{heading}</b>
        <br />
        {detail}
      </output>
    </>
  );
}
function Branch() {
  const [stage, set] = useState(0);
  return (
    <>
      <Choices
        value={stage}
        select={set}
        items={["Branch", "Commit", "Merge"]}
      />
      <svg className={style.graph} viewBox="0 0 340 126" aria-hidden="true">
        <path d="M24 32H176" />
        <circle cx={24} cy={32} r={6} />
        <circle cx={176} cy={32} r={6} />
        <g key={stage} className={style.branch}>
          <path
            pathLength="1"
            d={
              "M24 32C54 32 44 94 84 94" +
              (stage > 0 ? "H202" : "") +
              (stage === 2 ? "C252 94 236 32 304 32" : "")
            }
          />
          {stage > 0 && <circle cx={202} cy={94} r={6} />}
          {stage === 2 && (
            <>
              <path pathLength="1" d="M176 32H304" />
              <circle cx={304} cy={32} r={6} />
            </>
          )}
        </g>
        <text x="20" y="17">
          main
        </text>
        <text x="82" y="118">
          trip/log
        </text>
      </svg>
      <output>
        {
          [
            "Both branches start at A. The top line includes a later main commit.",
            "The trip/log change has its own commit. Neither line includes the other change yet.",
            "Merge commit joins the two histories. Run the combined tests.",
          ][stage]
        }
      </output>
    </>
  );
}
function Dashboard() {
  const [choice, set] = useState(0);
  const rows = [
    ["Road", 18],
    ["Walk", 3],
    ["Road", 12],
  ] as const;
  const visible = rows.filter(
    ([mode]) => choice === 0 || mode === (choice === 1 ? "Road" : "Walk"),
  );
  return (
    <>
      <Choices value={choice} select={set} items={["All", "Road", "Walk"]} />
      <div key={choice}>
        {visible.map(([mode, km]) => (
          <div key={km} className={style.bar}>
            <span>
              {mode} · {km} km
            </span>
            <i style={{ width: km * 5 + "%" }} />
          </div>
        ))}
      </div>
      <output>
        {visible.reduce((n, r) => n + r[1], 0)} km across {visible.length}{" "}
        {visible.length === 1 ? "leg" : "legs"}
      </output>
    </>
  );
}
function Phone() {
  const [count, set] = useState(0);
  return (
    <>
      <div className={style.phone}>
        <span>Trip counter</span>
        <b key={count}>{count}</b>stops
        <button type="button" onClick={() => set(count + 1)}>
          Add stop
        </button>
      </div>
      <button type="button" onClick={() => set(0)}>
        Reset
      </button>
      <output>Simulated UI · {count} saved in memory only</output>
    </>
  );
}
function Inputs({ budget }: { budget: boolean }) {
  const fields = budget
    ? ["Room (₹)", "Meals (₹)", "Bus (₹)", "Limit (₹)"]
    : ["Parameters (B)", "Bits per weight", "Available (GiB)"];
  const [numbers, set] = useState(
    budget ? ["900", "360", "140", "1600"] : ["3", "4", "8"],
  );
  const [a, b, c, d] = numbers.map(Number);
  const used = budget ? a + b + c : (a * 1e9 * b) / 8 / 2 ** 30;
  const cap = budget ? d : c;
  const valid =
    numbers.every((n) => n !== "" && Number.isFinite(Number(n))) &&
    cap > 0 &&
    (budget || (a > 0 && b > 0));
  return (
    <>
      {fields.map((f, i) => (
        <label key={f}>
          {f}
          <input
            type="number"
            min={0}
            step={budget ? 1 : "any"}
            value={numbers[i]}
            onChange={(e) => {
              const v = e.target.value;
              if (
                v === "" ||
                (+v >= 0 && +v <= 1000000 && (!budget || Number.isInteger(+v)))
              )
                set(numbers.map((n, j) => (i === j ? v : n)));
            }}
          />
        </label>
      ))}
      <div className={css.meter} aria-hidden="true">
        <div
          style={{
            width: valid ? Math.min(100, (used / cap) * 100) + "%" : "0%",
            background: used > cap ? "var(--accent-rose)" : undefined,
          }}
        />
      </div>
      <output>
        {!valid
          ? "Complete the fields and choose a positive limit."
          : budget
            ? "₹" +
              used +
              " spent · ₹" +
              Math.abs(cap - used) +
              (cap >= used ? " left" : " over budget")
            : used.toFixed(2) +
              " GiB for weights alone · " +
              (used >= cap
                ? "No room for overhead"
                : "Check runtime and context memory separately")}
      </output>
    </>
  );
}
export function Workshop({ kind }: { kind: Kind }) {
  const [Icon, title] =
    kind in tools
      ? tools[kind as keyof typeof tools]
      : ([
          scenarios[kind as keyof typeof scenarios].icon,
          scenarios[kind as keyof typeof scenarios].title,
        ] as const);
  return (
    <section data-lab={kind} aria-label={title} className={css.lab}>
      <header>
        <Icon aria-hidden="true" />
        {title}
      </header>
      {kind === "git" ? (
        <Branch />
      ) : kind === "dashboard" ? (
        <Dashboard />
      ) : kind === "flutter" ? (
        <Phone />
      ) : kind === "ai" || kind === "expense" ? (
        <Inputs budget={kind === "expense"} />
      ) : (
        <Trace kind={kind} />
      )}
    </section>
  );
}
