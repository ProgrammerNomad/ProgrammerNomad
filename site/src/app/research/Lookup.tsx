"use client";
import { useState } from "react";
import result from "../../../public/examples/lookup-results.json";
import s from "../labs/practice.module.css";
export function Lookup() {
  const [index, select] = useState(1);
  const row = result.rows[index];
  return (
    <div className={s.panel} data-practice="benchmark">
      <div className={s.controls}>
        {result.rows.map(({ size }, i) => (
          <button
            key={size}
            aria-pressed={i === index}
            onClick={() => select(i)}
          >
            {size} records
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {(["scan", "build", "read"] as const).map((k, i) => (
          <div key={k} className="mb-4">
            {["Array scan", "Build Map", "Read Map"][i]} · {row[k]} ms
            <div
              className="mt-2 h-2 origin-left bg-lime motion-safe:transition-transform motion-safe:duration-500"
              style={{
                transform:
                  "scaleX(" +
                  row[k] / Math.max(row.scan, row.build, row.read) +
                  ")",
              }}
            />
          </div>
        ))}
        Checksum · {row.checksum}
      </div>
    </div>
  );
}
