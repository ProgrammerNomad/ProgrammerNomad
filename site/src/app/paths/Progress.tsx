"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import css from "../tools/tools.module.css";
const exercises: Record<string, string[]> = {
  "coding-while-traveling": [
    "A train leaves at 23:48 and arrives at 00:12. How many minutes pass?",
    "24",
    "Add the 12 minutes before midnight to the 12 after.",
    "event-loop",
    "commute.zip",
  ],
  "offline-development": [
    "Five checks pass but local fixtures fail. How many points remain out of 100 if fixtures count for 20?",
    "80",
    "The missing 20 points still block a full rehearsal.",
    "offline-score",
    "trip-log.zip",
  ],
  "motorcycle-remote-work": [
    "At 30 km/L, how many kilometres can you model with 12 litres and a 2 litre reserve?",
    "300",
    "Subtract the reserve before multiplying by mileage.",
    "road-stops",
    "field-checklist.txt",
  ],
  "developer-open-source": [
    "Two bookings have the same city ID. How many rows match a single city in an inner join?",
    "2",
    "The city is repeated once per matching booking.",
    "sql-joins",
    "recover.zip",
  ],
};
export default function Progress({
  slug,
  steps,
}: {
  slug: string;
  steps: string[][];
}) {
  const [done, set] = useState<string[]>([]),
    [answer, edit] = useState(""),
    [ready, enable] = useState(false),
    [memory, fallback] = useState(false);
  const key = "np:path:" + slug;
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(saved))
        set(steps.map((x) => x[0]).filter((x) => saved.includes(x)));
    } catch {
      fallback(true);
    }
    enable(true);
  }, [key, steps]);
  const [question, solution, why, tool, file] = exercises[slug];
  function update(next: string[]) {
    set(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      fallback(true);
    }
  }
  return (
    <>
      <section data-learning={slug} className={css.panel}>
        <span>
          {done.length} / {steps.length} milestones ·{" "}
          {memory ? "Session only" : "Saved on this device when available"}
        </span>
        <svg viewBox="0 0 500 75" className={css.land} aria-hidden>
          <path
            d="M10 62L85 30 160 49 256 7 334 49 388 28 490 62"
            stroke="var(--text-muted)"
            fill="none"
          />
          <path d="M10 62H490" stroke="var(--atlas-line)" />
          <path
            d="M10 62H490"
            stroke="var(--lime)"
            strokeWidth={3}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - done.length / steps.length}
          />
          {steps.map(([href], i) => (
            <circle
              className={css.dot}
              key={href}
              cx={10 + (480 * (i + 1)) / steps.length}
              cy={62}
              r={done.includes(href) ? 8 : 5}
              fill={done.includes(href) ? "var(--lime)" : "var(--text-muted)"}
            />
          ))}
        </svg>
        {steps.map(([href, name]) => (
          <label key={href}>
            <input
              type="checkbox"
              disabled={!ready}
              checked={done.includes(href)}
              onChange={(e) =>
                update(
                  e.target.checked
                    ? [...done, href]
                    : done.filter((x) => x !== href),
                )
              }
            />{" "}
            {name}
          </label>
        ))}
        <button disabled={!ready} onClick={() => update([])}>
          Clear progress
        </button>
      </section>
      <section className={css.panel}>
        <h2>Test your answer</h2>
        <label>
          {question}
          <input
            type="number"
            value={answer}
            onChange={(e) => edit(e.target.value)}
          />
        </label>
        <div aria-live="polite">
          {answer &&
            (Number(answer) === Number(solution) ? "Correct. " : "Try again. ")}
          {answer && why}
        </div>
        <div className={css.actions}>
          <Link href={"/tools/" + tool}>Open the practice tool ↗</Link>
          <a href={"/examples/" + file} download>
            Download exercise ↓
          </a>
        </div>
      </section>
    </>
  );
}
