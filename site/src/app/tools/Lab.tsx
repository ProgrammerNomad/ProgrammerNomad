"use client";
import { useEffect, useState, type ReactNode } from "react";
import css from "./tools.module.css";
import { extraTools } from "@/lib/extra-tools";
import { DataLab, CodeLab } from "./CodeLab";
import { TravelLab } from "./TravelLab";
export function Output({
  text,
  children,
  error = false,
  download,
}: {
  text: string;
  children?: ReactNode;
  error?: boolean;
  download?: string;
}) {
  return (
    <div className={css.screen} data-invalid={error}>
      {children}
      <div role="status" data-result={download}>
        <pre key={text} className={css.row}>
          {text}
        </pre>
      </div>
    </div>
  );
}
export function Options({
  name,
  items,
  value,
  set,
}: {
  name: string;
  items: string[];
  value: string;
  set: (x: string) => void;
}) {
  return (
    <label>
      {name}
      <select value={value} onChange={(e) => set(e.target.value)}>
        {items.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
export function Gauge({ rows }: { rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <dl className={css.chart}>
      {rows.map(([label, num], i) => (
        <div key={i}>
          <dt>{label}</dt>
          <dd>{+num.toFixed(2)}</dd>
          <div className={css.track}>
            <span style={{ transform: "scaleX(" + num / max + ")" }} />
          </div>
        </div>
      ))}
    </dl>
  );
}
export default function Lab({ slug }: { slug: string }) {
  const [ready, set] = useState(false);
  useEffect(() => set(true), []);
  const i = extraTools.findIndex((t) => t.slug === slug);
  return (
    <fieldset disabled={!ready} style={{ minWidth: 0 }}>
      {i < 4 ? (
        <DataLab slug={slug} />
      ) : i < 10 ? (
        <CodeLab slug={slug} />
      ) : (
        <TravelLab slug={slug} />
      )}
    </fieldset>
  );
}
