"use client";

import { useState, type ReactNode } from "react";
import {
  Check,
  CircleX,
  ArrowRight,
  ArrowDown,
  GitBranch,
  Smartphone,
  CalendarDays,
  Database,
  Package,
  Code2,
  Gamepad2,
  Table2,
  Backpack,
  CloudOff,
} from "lucide-react";
import css from "./DeveloperLab.module.css";

const labs = {
  ci: [GitBranch, "Local pipeline"],
  phone: [Smartphone, "Device diagnostics"],
  plan: [CalendarDays, "Two-day checklist"],
  restore: [Database, "Restore rehearsal"],
  shipping: [Package, "Checkout simulator"],
  editor: [Code2, "Editor comparison"],
  game: [Gamepad2, "Trail compiler"],
  data: [Table2, "Import preview"],
  pack: [Backpack, "Weigh the kit"],
  sync: [CloudOff, "Sync simulator"],
} as const;
type Kind = keyof typeof labs;

function Flow({ labels, failed = -1 }: { labels: string[]; failed?: number }) {
  return (
    <div className={css.flow} key={labels.join("-") + failed}>
      {labels.map((label, i) => (
        <div
          key={i}
          style={{ animationDelay: i * 120 + "ms" }}
          data-state={
            i === failed
              ? "failed"
              : failed >= 0 && i > failed
                ? "waiting"
                : "pass"
          }
        >
          {i === failed ? (
            <CircleX />
          ) : failed >= 0 && i > failed ? (
            <span>···</span>
          ) : (
            <Check />
          )}
          {label}
        </div>
      ))}
    </div>
  );
}

function Options({
  labels,
  choose,
  selected,
}: {
  labels: string[];
  choose: (i: number) => void;
  selected: number;
}) {
  return (
    <div className={css.buttons}>
      {labels.map((label, i) => (
        <button
          type="button"
          key={label}
          aria-pressed={selected === i}
          onClick={() => choose(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Scenarios({
  kind,
}: {
  kind: "ci" | "phone" | "shipping" | "editor" | "restore";
}) {
  const [step, set] = useState(0);
  const cases = {
    ci: [
      ["Fail test", "Fix locally", "Reconnect"],
      ["Clock math", "Tests", "Build", "Remote CI"],
      [
        "−1416 ≠ 24. Build skipped. Correct the midnight rollover.",
        "24 minutes. Tests and build pass locally. Remote checks pending.",
        "Simulated runner passed on the same revision. Review before releasing.",
      ],
      [1, 3, -1],
    ],
    phone: [
      ["Charge only", "Unauthorized", "Device ready", "Missing cache"],
      ["USB data", "Trust", "Build", "Install"],
      [
        "No transport. Try a known data cable.",
        "Confirm the computer on your own unlocked test phone.",
        "Authorized device and prepared build. Run the launch test.",
        "The phone is ready. Resolve the missing build dependency online.",
      ],
      [0, 1, -1, 2],
    ],
    shipping: [
      ["No zone", "No courier", "Rate returned", "Order placed", "Delivered"],
      ["Zone", "Service", "Quote", "Order", "Booking", "Delivery"],
      [
        "Check which zone matches the address.",
        "The method matched but returned no service for this sample.",
        "Example ₹85 shipping. No order or shipment exists yet.",
        "₹900 goods + ₹85 shipping = ₹985 before tax. Booking and delivery still need separate confirmation.",
        "Simulated external fulfillment. Check a separate booking reference and carrier delivery receipt.",
      ],
      [0, 1, 3, 4, -1],
    ],
    restore: [
      ["After delete", "Open backup", "Restore copy", "Verify rows"],
      ["Snapshot", "Live table", "New copy", "Check"],
      [
        "One row left in the live file. Stop writes.",
        "Snapshot has two rows. Keep the damaged original.",
        "Copied into a separate file. Compare keys before switching.",
        "Keys 1 and 2 match. Integrity check returned ok.",
      ],
      [1, 2, 3, -1],
    ],
    editor: [
      ["VS Code", "IntelliJ IDEA", "Terminal"],
      ["Open", "Resolve", "Run"],
      [
        "Open the folder. Check the Java extension and JDK. Use Run above main.",
        "Select the project JDK, open the source file and run main from the gutter.",
        "Compile with javac Leg.java and run java Leg. Use this result as the baseline.",
      ],
      [-1, -1, -1],
    ],
  } as const;
  const [buttons, stages, messages, stops] = cases[kind];
  const pending =
    (kind === "shipping" && (step === 2 || step === 3)) ||
    (kind === "ci" && step === 1) ||
    (kind === "restore" && step > 0 && step < 3);
  return (
    <>
      <Options labels={[...buttons]} selected={step} choose={set} />
      <Flow
        key={step}
        labels={pending ? stages.slice(0, stops[step]) : [...stages]}
        failed={pending ? -1 : stops[step]}
      />
      <output>{messages[step]}</output>
    </>
  );
}

const tasks = [
  "Day 1 · Save a passing baseline",
  "Day 1 · Reproduce one failure",
  "Day 1 · Write the restart note",
  "Day 2 · Fix and rerun",
  "Day 2 · Check the build",
  "Day 2 · Compare with remote CI",
];
function Checklist() {
  const [done, set] = useState<number[]>([]);
  return (
    <>
      {tasks.map((t, i) => (
        <label key={t}>
          <input
            type="checkbox"
            checked={done.includes(i)}
            onChange={() =>
              set(done.includes(i) ? done.filter((x) => x !== i) : [...done, i])
            }
          />
          {t}
        </label>
      ))}
      <Meter percent={(100 * done.length) / tasks.length} />
      <output>
        {done.length} of 6 complete ·{" "}
        {done.length === 6
          ? "Ready for review"
          : "Download your progress before leaving."}
      </output>
      <a
        download="offline-plan.txt"
        href={
          "data:text/plain;charset=utf-8," +
          encodeURIComponent(
            tasks
              .map((t, i) => (done.includes(i) ? "[x] " : "[ ] ") + t)
              .join("\n"),
          )
        }
      >
        Download checklist ↓
      </a>
    </>
  );
}

function Meter({ percent }: { percent: number }) {
  return (
    <div className={css.meter} aria-hidden="true">
      <div style={{ width: Math.min(percent, 100) + "%" }} />
    </div>
  );
}

function Pack() {
  const defaults = ["1360", "290", "310", "740", "130"];
  const [grams, set] = useState(defaults);
  const total = grams.reduce((n, v) => n + Number(v), 0);
  return (
    <>
      {["Laptop", "Charger", "Sleeve", "Bag", "Extras"].map((t, i) => (
        <label key={t}>
          {t} (g)
          <input
            type="number"
            min="0"
            max="30000"
            value={grams[i]}
            onChange={(e) => {
              const v = e.target.value;
              if (v === "" || (/^\d+$/.test(v) && Number(v) <= 30000))
                set(grams.map((x, j) => (j === i ? v : x)));
            }}
          />
        </label>
      ))}
      <Meter percent={total / 30} />
      <output>
        {total} g · {Math.abs(total - 3000)} g {total > 3000 ? "over" : "under"}{" "}
        the example 3 kg target
      </output>
      <button type="button" onClick={() => set(defaults)}>
        Reset weights
      </button>
    </>
  );
}

function Game() {
  const [moves, set] = useState("");
  let at = 0;
  for (const move of moves) at += move === "R" ? 1 : 4;
  const blocked = [2, 5, 12];
  const won = at === 15,
    lost = blocked.includes(at);
  return (
    <>
      <div className={css.board} aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i}>{blocked.includes(i) ? "×" : i === 15 ? "⚑" : ""}</span>
        ))}
        <i
          style={{
            transform:
              "translate(" +
              (at % 4) * 100 +
              "%," +
              Math.floor(at / 4) * 100 +
              "%)",
          }}
        />
      </div>
      <output>
        Row {Math.floor(at / 4) + 1}, column {(at % 4) + 1} ·{" "}
        {won
          ? "Route complete"
          : lost
            ? "Blocked. Undo one step."
            : moves || "Start"}
      </output>
      <div className={css.buttons}>
        <button
          type="button"
          disabled={lost || at % 4 === 3}
          onClick={() => set(moves + "R")}
        >
          <ArrowRight /> Right
        </button>
        <button
          type="button"
          disabled={lost || at >= 12}
          onClick={() => set(moves + "D")}
        >
          <ArrowDown /> Down
        </button>
        <button
          type="button"
          disabled={!moves}
          onClick={() => set(moves.slice(0, -1))}
        >
          Undo
        </button>
        <button type="button" onClick={() => set("")}>
          Reset
        </button>
      </div>
    </>
  );
}

function ImportLab() {
  const [value, set] = useState("a,18\nb,12\na,18\nc,?"),
    seen = new Set<string>();
  let km = 0;
  const rows = value
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => {
      const [id, distance, ...extra] = line.split(",");
      if (extra.length || !id || !/^\d{1,5}$/.test(distance ?? ""))
        return "Invalid";
      if (seen.has(id)) return "Duplicate";
      seen.add(id);
      km += Number(distance);
      return "Accept";
    });
  return (
    <>
      <label>
        Simple rows · id,km
        <textarea
          spellCheck={false}
          rows={5}
          maxLength={400}
          value={value}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className={css.rows}>
        {rows.map((status, i) => (
          <span key={i + status} data-good={status === "Accept"}>
            {i + 1} · {status}
          </span>
        ))}
      </div>
      <output>
        {seen.size} accepted · {rows.length - seen.size} rejected · {km} km
      </output>
    </>
  );
}

function Sync() {
  const [step, set] = useState(0);
  const actions = ["Save offline", "Reconnect", "Retry same ID", "Start over"];
  return (
    <>
      <Flow
        labels={["Draft", "Outbox", "Server", "Receipt"].slice(
          0,
          Math.min(step + 1, 4),
        )}
      />
      <output>
        {
          [
            "No writes yet. Device offline.",
            "Local note n7 committed. One item queued.",
            "Server stored n7. Receipt lost. Keep it queued.",
            "Server recognized n7. One server row, zero pending.",
          ][step]
        }
      </output>
      <button type="button" onClick={() => set((step + 1) % 4)}>
        {actions[step]}
      </button>
    </>
  );
}

export function DeveloperLab({ kind }: { kind: Kind }) {
  const [Icon, title] = labs[kind];
  let body: ReactNode;
  switch (kind) {
    case "game":
      body = <Game />;
      break;
    case "plan":
      body = <Checklist />;
      break;
    case "data":
      body = <ImportLab />;
      break;
    case "pack":
      body = <Pack />;
      break;
    case "sync":
      body = <Sync />;
      break;
    default:
      body = <Scenarios kind={kind} />;
  }
  return (
    <section className={css.lab} aria-label={title} data-lab={kind}>
      <header>
        <Icon aria-hidden="true" />
        {title}
      </header>
      {body}
    </section>
  );
}
