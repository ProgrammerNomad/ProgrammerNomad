"use client";
import { useState } from "react";
import s from "./FieldRun.module.css";

const cases = {
  mountain: [
    "Rehearse a cold start",
    "Runtime",
    "Cached packages",
    "Local data",
    "Test runner",
  ],
  train: ["Budget the ride", "Read", "Edit", "Verify", "Save"],
  offline: [
    "Rebuild without a signal",
    "Checkout",
    "Dependencies",
    "Fixtures",
    "Assertions",
  ],
  editor: [
    "Compare identical Java tasks",
    "First build",
    "Rename",
    "Test",
    "Restart",
  ],
  battery: ["Budget a charge", "Editor", "Builds", "Video call", "Reserve"],
  expense: ["Post each receipt", "Room", "Meals", "Bus", "Bus again"],
  hotspot: ["Track a metered day", "Calls", "Browsing", "SDK", "Retry"],
  bike: ["Balance a sample load", "Left bag", "Centre", "Right bag"],
  beach: ["Cut a 12-second film", "Establish", "Detail", "People", "Exit"],
  pi: ["Inspect a dashboard refresh", "Clock", "Weather", "Message", "Storage"],
} as const;
type Topic = keyof typeof cases;
const choices: Record<Topic, string[]> = {
  mountain: ["Empty cache", "Packed cache"],
  train: ["35 minutes", "18 minutes"],
  offline: ["Missing fixture", "Bundled fixture"],
  editor: ["VS Code", "IntelliJ IDEA"],
  battery: ["One call", "Audio only"],
  expense: ["Append blindly", "Unique ID"],
  hotspot: ["Retry now", "Defer SDK"],
  bike: ["Initial load", "Move 1 kg right"],
  beach: ["Landscape first", "Faces first"],
  pi: ["Online", "Signal lost"],
};
function model(topic: Topic, alternate: boolean, input: number) {
  switch (topic) {
    case "train":
      return alternate ? [5, 6, 2, 5] : [10, 15, 5, 5];
    case "editor":
      return alternate ? [input, 14, 7, 18] : [input, 17, 8, 12];
    case "battery":
      return [8, 16, alternate ? 6 : 18, input];
    case "expense":
      return [900, 360, 140, alternate ? 0 : 140];
    case "hotspot":
      return [1440, 350, alternate ? 0 : 1200, alternate ? 0 : 1200];
    case "bike":
      return alternate ? [input - 1, 3, 3] : [input, 3, 2];
    case "beach":
      return alternate ? [2, 2, 6, 2] : [5, 2, 3, 2];
    case "mountain":
      return alternate ? [1, 1, 1, 1] : [1, 0, 0, 0];
    case "offline":
      return alternate ? [1, 1, 1, 1] : [1, 1, 0, 0];
    case "pi":
      return [1, alternate ? 0 : 1, 1, 1];
  }
}
const inputs = {
  editor: ["First build (seconds)", 30, 1, 180],
  battery: ["Reserve (%)", 20, 5, 60],
  bike: ["Initial left bag (kg)", 4, 1, 8],
} as const;
export function FieldRun({ topic }: { topic: Topic }) {
  const [label, ...parts] = cases[topic];
  const param =
    topic in inputs ? inputs[topic as keyof typeof inputs] : undefined;
  const [alt, swap] = useState(false),
    [input, change] = useState<number>(param?.[1] ?? 0);
  const values = model(topic, alt, input);
  const total = values.reduce((a, b) => a + b, 0);
  const unit = {
    train: " min",
    editor: " s",
    battery: "%",
    expense: " INR",
    hotspot: " MB",
    bike: " kg",
    beach: " s",
    pi: "",
    mountain: "",
    offline: "",
  }[topic];
  const result = {
    battery:
      total > 100
        ? "Over budget by " + (total - 100) + " points"
        : 100 - total + " percentage points unallocated",
    expense: "Balance from INR 1,600 = " + (1600 - total) + " INR",
    bike: "Side difference " + Math.abs(values[0] - values[2]) + " kg",
    mountain: alt
      ? "All four prerequisites ready"
      : "Blocked at package install",
    offline: alt
      ? "Assertions can run"
      : "Test data missing. Stop before assertions.",
    pi: alt
      ? "Weather stale. Keep the timestamp visible."
      : "Four current readings",
    beach:
      "12 s storyboard · " +
      (alt
        ? "People → Detail → Establish → Exit"
        : "Establish → Detail → People → Exit"),
    train: total + " minutes including shutdown",
    editor: total + " seconds across four tasks",
    hotspot: (total / 1000).toFixed(2) + " GB at 1,000 MB per GB",
  }[topic];
  const scale = Math.max(...values, 1);
  const timeline = topic === "train" || topic === "beach";
  const order =
    topic === "beach" && alt ? [2, 1, 0, 3] : parts.map((_, i) => i);
  return (
    <section className={s.run} data-run={topic} aria-label={label}>
      <strong>{label}</strong>
      <small>Interactive example · simulated inputs</small>
      <div className={s.options}>
        {choices[topic].map((text, i) => (
          <button
            type="button"
            key={text}
            aria-pressed={alt === !!i}
            onClick={() => swap(!!i)}
          >
            {text}
          </button>
        ))}
      </div>
      {param && (
        <label>
          {param[0]} · {input}
          <input
            type="range"
            min={param[2]}
            max={param[3]}
            value={input}
            onChange={(e) => change(+e.target.value)}
          />
        </label>
      )}
      {timeline && (
        <div className={s.timeline} aria-hidden="true">
          {order.map((i) => (
            <span
              key={parts[i]}
              style={{ width: (values[i] * 100) / total + "%" }}
            >
              {values[i]}
              {unit}
            </span>
          ))}
        </div>
      )}
      <div className={s.rows} key={String(alt)}>
        {order.map((i) => (
          <div key={parts[i]}>
            <div className={s.line}>
              <span>{parts[i]}</span>
              <span>
                {unit
                  ? values[i] + unit
                  : values[i]
                    ? "Ready"
                    : topic === "pi"
                      ? "Stale"
                      : "Blocked"}
              </span>
            </div>
            {!timeline && (
              <div className={s.track}>
                <div
                  style={{ transform: "scaleX(" + values[i] / scale + ")" }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <output aria-live="polite">{result}</output>
    </section>
  );
}
