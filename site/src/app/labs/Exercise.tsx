"use client";
import { useState } from "react";
import {
  Cloud,
  CloudOff,
  Database,
  Package,
  Terminal,
  GitCommitHorizontal,
  Check,
  ArrowRight,
} from "lucide-react";
import s from "./practice.module.css";

const prompts = [
  [
    "console.log('A')\nPromise.resolve().then(() => console.log('B'))\nconsole.log('C')",
    ["A B C", "A C B", "B A C"],
    1,
    "The promise callback waits for the synchronous script to finish. Then the microtask runs.",
  ],
  [
    "const items = [1, 2, 3]\nconsole.log(items.map(x => x * 2).join(','))",
    ["1,2,3", "2,3,4", "2,4,6"],
    2,
    "map produces a new array using the returned value for each input.",
  ],
  [
    "const make = n => () => ++n\nconst next = make(4)\nconsole.log(next(), next())",
    ["5 6", "4 5", "5 5"],
    0,
    "Both calls share the same captured binding. Prefix increment updates before returning.",
  ],
  [
    "console.log(0 ?? 7, 0 || 7)",
    ["7 7", "0 7", "0 0"],
    1,
    "Zero is falsy but is neither null nor undefined. Only the second expression uses its fallback.",
  ],
  [
    "const a = {km: 8}\nconst b = a\nb.km++\nconsole.log(a.km, a === b)",
    ["8 false", "8 true", "9 true"],
    2,
    "Both names point at the same object. The increment is visible from either reference.",
  ],
  [
    "const data = new Set([1, '1', 1])\nconsole.log(data.size)",
    ["2", "3", "1"],
    0,
    "Repeated numeric values collapse to one entry. The string remains distinct.",
  ],
] as const;
function Quiz() {
  const [answers, set] = useState<number[]>([]);
  const i = Math.min(answers.length, 5),
    [code, choices, correct, reason] = prompts[i];
  const [choice, pick] = useState<number>();
  const finished = answers.length === prompts.length;
  const score = answers.filter((a, n) => a === prompts[n][2]).length;
  return (
    <>
      <div className={s.eyebrow}>
        {finished ? "Complete" : "Question " + (i + 1) + " / " + prompts.length}
      </div>
      <progress
        aria-label="Questions answered"
        max={prompts.length}
        value={
          finished
            ? answers.length
            : answers.length + Number(choice !== undefined)
        }
      />
      {!finished ? (
        <>
          <pre key={i}>{code}</pre>
          <h2>What gets logged?</h2>
          <div className={s.controls}>
            {choices.map((c, n) => (
              <button
                key={c}
                disabled={choice !== undefined}
                aria-pressed={choice === n}
                onClick={() => pick(n)}
              >
                {c}
              </button>
            ))}
          </div>
          {choice !== undefined && (
            <div role="status">
              <p>
                {choice === correct
                  ? "Correct. "
                  : "Answer: " + choices[correct] + ". "}
                {reason}
              </p>
              <button
                onClick={() => {
                  set([...answers, choice]);
                  pick(undefined);
                }}
              >
                {i === 5 ? "Show score" : "Next question"}{" "}
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </>
      ) : (
        <div role="status">
          <h2>
            {score} of {prompts.length} correct
          </h2>
          {prompts.map(([sample, options, key, why], n) =>
            answers[n] === key ? null : (
              <details key={sample}>
                <summary>Review question {n + 1}</summary>
                <pre>{sample}</pre>
                <p>
                  {options[key]} · {why}
                </p>
              </details>
            ),
          )}
          <button onClick={() => set([])}>Try again</button>
        </div>
      )}
    </>
  );
}
function Desk() {
  const [online, connect] = useState(true),
    [packages, cache] = useState(false),
    [fixture, save] = useState(false),
    [passed, test] = useState(false),
    [queued, commit] = useState(false),
    [synced, sync] = useState(false),
    [message, log] = useState("Try disconnecting before your first build.");
  const stages = [
    ["Packages", packages, Package],
    ["Fixture", fixture, Database],
    ["Offline test", passed, Terminal],
    ["Commit", queued, GitCommitHorizontal],
    ["Synced", synced, Cloud],
  ] as const;
  return (
    <>
      <div className={s.controls}>
        <button
          aria-pressed={!online}
          onClick={() => {
            connect(!online);
            log(
              online
                ? "Offline. Local files stay available."
                : "Connected to the simulated origin.",
            );
          }}
        >
          {online ? <Cloud /> : <CloudOff />}
          {online ? "Disconnect" : "Reconnect"}
        </button>
        <span>{online ? "Network online" : "Network offline"}</span>
      </div>
      <div className={s.stages}>
        {stages.map(([label, ready, Icon]) => (
          <div key={label} data-ready={ready}>
            {ready ? <Check /> : <Icon />}
            {label}
          </div>
        ))}
      </div>
      <pre role="status" key={message}>
        $ trip-check{"\n"}
        {message}
      </pre>
      <div className={s.controls}>
        <button
          disabled={!online || packages}
          onClick={() => {
            cache(true);
            log("Dependencies cached locally.");
          }}
        >
          Cache packages
        </button>
        <button
          disabled={!online || fixture}
          onClick={() => {
            save(true);
            log("Saved fares.json with 3 rides.");
          }}
        >
          Save fixture
        </button>
        <button
          disabled={passed}
          onClick={() => {
            if (!packages || !fixture)
              return log(
                "Missing " +
                  [!packages && "packages", !fixture && "fares.json"]
                    .filter(Boolean)
                    .join(" and ") +
                  ". Connect and prepare the missing input.",
              );
            if (online)
              return log(
                "Inputs ready. Disconnect to prove offline operation.",
              );
            test(true);
            log("PASS · 80 + 45 + 125 = INR 250");
          }}
        >
          Run offline test
        </button>
        <button
          disabled={!passed || queued || online}
          onClick={() => {
            commit(true);
            log("Local commit queued. Reconnect to sync.");
          }}
        >
          Commit offline
        </button>
        <button
          disabled={!queued || !online || synced}
          onClick={() => {
            sync(true);
            log(
              "Complete. One simulated change synced. No real files were modified.",
            );
          }}
        >
          Sync changes
        </button>
      </div>
      <p>
        Simulation only. No network settings, packages or Git repositories are
        changed.
      </p>
    </>
  );
}
const items = [
  ["Laptop", 1800],
  ["Power supply", 420],
  ["Camera", 800],
  ["SSD", 95],
  ["Rain cover", 180],
  ["Water", 1000],
] as const;
const bags = ["Left", "Centre", "Right", "Leave behind"];
function Packing() {
  const [position, move] = useState([0, 0, 2, 1, 2, 1]),
    [copied, report] = useState("");
  const grams = bags.map((_, b) =>
    items.reduce((sum, [, g], i) => sum + (position[i] === b ? g : 0), 0),
  );
  const list = items
    .map(([n, g], i) => n + " " + g + " g / " + bags[position[i]])
    .join("\n");
  return (
    <>
      <div className={s.cargo}>
        {bags.slice(0, 3).map((side, i) => (
          <div key={side}>
            <div className={s.bag}>
              <div style={{ height: (grams[i] / 4295) * 100 + "%" }} />
              <Package size={30} />
            </div>
            {side}
            <br />
            {grams[i]} g
          </div>
        ))}
      </div>
      <p role="status">
        Packed {grams[0] + grams[1] + grams[2]} g · Side difference{" "}
        {Math.abs(grams[0] - grams[2])} g
      </p>
      <div className={s.fields}>
        {items.map(([item, g], i) => (
          <label key={item}>
            {item} · {g} g
            <select
              value={position[i]}
              onChange={(e) => {
                move(
                  position.map((v, j) =>
                    i === j ? Number(e.target.value) : v,
                  ),
                );
                report("");
              }}
            >
              {bags.map((name, b) => (
                <option key={name} value={b}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(list);
            report("Copied");
          } catch {
            report(list);
          }
        }}
      >
        Copy packing list
      </button>
      <output className="whitespace-pre-wrap">{copied}</output>
    </>
  );
}
export function Exercise({ slug }: { slug: string }) {
  const [version, reset] = useState(0);
  return (
    <section className={s.panel} data-practice={slug}>
      <div key={version}>
        {slug === "offline-workspace" ? (
          <Desk />
        ) : slug === "motorcycle-packing" ? (
          <Packing />
        ) : (
          <Quiz />
        )}
      </div>
      <button className={s.reset} onClick={() => reset(version + 1)}>
        Reset exercise
      </button>
    </section>
  );
}
