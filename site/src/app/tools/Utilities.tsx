"use client";
import { useEffect, useState } from "react";
import Papa from "papaparse";
import dynamic from "next/dynamic";
import css from "./tools.module.css";
const Markdown = dynamic(() => import("./Preview"));
const Sql = dynamic(() => import("./Sql"));
const samples: Record<string, string> = {
  "csv-to-json": 'code,city\n004,"Delhi, India"\n005,Manali',
  "csv-validator": "code,city\nNDLS,New Delhi\nNDLS,Delhi\nAGC,",
  "json-to-typescript":
    '{"city":"Delhi","legs":[{"km":12},{"km":22,"train":true}]}',
  "markdown-preview":
    "# Trip log\n\n- Download maps\n- Run **offline** tests\n\n| Day | km |\n| --- | --- |\n| Fri | 120 |",
  "npm-dependency-analyzer": JSON.stringify(
    {
      lockfileVersion: 3,
      packages: {
        "": { dependencies: { atlas: "1.0.0" } },
        "node_modules/atlas": { version: "1.0.0" },
        "node_modules/atlas/node_modules/map": {
          version: "2.0.0",
          hasInstallScript: true,
        },
      },
    },
    null,
    2,
  ),
};
function infer(v: unknown, depth = 0): string {
  if (depth > 24) throw Error("Limit nesting to 24 levels.");
  if (v === null) return "null";
  if (Array.isArray(v))
    return (
      "Array<" +
      ([...new Set(v.map((x) => infer(x, depth + 1)))].join(" | ") ||
        "unknown") +
      ">"
    );
  if (typeof v !== "object") return typeof v;
  const indent = "  ".repeat(depth);
  return (
    "{\n" +
    Object.entries(v)
      .map(
        ([k, x]) =>
          indent + "  " + JSON.stringify(k) + ": " + infer(x, depth + 1) + ";",
      )
      .join("\n") +
    "\n" +
    indent +
    "}"
  );
}
function convert(slug: string, text: string, separator: string) {
  if (slug.startsWith("csv")) {
    const { data, errors } = Papa.parse<string[]>(text.replace(/^\uFEFF/, ""), {
      skipEmptyLines: true,
      delimiter: separator,
    });
    if (errors.length) throw Error(errors[0].message);
    const [head, ...rows] = data;
    if (!head || !rows.length)
      throw Error("Enter a header and at least one record.");
    const keys = head.map((k) => k.trim());
    if (keys.some((k) => !k) || new Set(keys).size !== keys.length)
      throw Error("Headers must be unique and nonempty.");
    const issues: string[] = [],
      seen = new Set<string>();
    rows.forEach((r, i) => {
      const id = r[0]?.trim();
      if (r.length !== keys.length)
        issues.push(
          "Record " +
            (i + 1) +
            ": expected " +
            keys.length +
            " columns, got " +
            r.length,
        );
      if (r.some((x) => !x.trim()))
        issues.push("Record " + (i + 1) + ": empty field");
      if (id && seen.has(id))
        issues.push("Record " + (i + 1) + ": duplicate key " + id);
      if (id) seen.add(id);
    });
    if (slug === "csv-validator")
      return (
        rows.length +
        " records · " +
        issues.length +
        " issues\n" +
        issues.join("\n")
      );
    if (rows.some((r) => r.length !== keys.length))
      throw Error("Fix uneven rows before conversion.");
    return JSON.stringify(
      rows.map((r) => Object.fromEntries(keys.map((k, i) => [k, r[i]]))),
      null,
      2,
    );
  }
  const v = JSON.parse(text);
  if (slug === "json-to-typescript")
    return (
      (v && typeof v === "object" && !Array.isArray(v)
        ? "interface TripRecord "
        : "type TripRecord = ") + infer(v)
    );
  if (
    ![2, 3].includes(v?.lockfileVersion) ||
    !v.packages ||
    Array.isArray(v.packages) ||
    !v.packages[""]
  )
    throw Error("Use a v2 or v3 lockfile with a root packages entry.");
  const root = v.packages[""],
    direct = new Set([
      ...Object.keys(root.dependencies ?? {}),
      ...Object.keys(root.devDependencies ?? {}),
      ...Object.keys(root.optionalDependencies ?? {}),
    ]);
  const rows = Object.entries<{ version?: string; hasInstallScript?: boolean }>(
    v.packages,
  )
    .filter(([path]) => path)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  return (
    direct.size +
    " direct declarations · " +
    rows.length +
    " installations · " +
    rows.filter(([, p]) => p.hasInstallScript).length +
    " install scripts\n" +
    rows
      .map(([path, p]) => {
        const parts = path.split("node_modules/");
        return (
          "  ".repeat(Math.min(24, Math.max(0, parts.length - 2))) +
          "↳ " +
          parts.at(-1) +
          "@" +
          (p.version || "local") +
          (p.hasInstallScript ? " [install script]" : "")
        );
      })
      .join("\n")
  );
}
export function Result({ text }: { text: string }) {
  return (
    <div className={css.screen} role="status">
      <div className={css.bar} aria-hidden>
        <i key={text.slice(0, 100) + text.length} />
      </div>
      <pre>{text}</pre>
    </div>
  );
}
export default function Utilities({ slug }: { slug: string }) {
  const [interactive, enable] = useState(false);
  useEffect(() => enable(true), []);
  const [text, set] = useState(samples[slug] || ""),
    [delimiter, choose] = useState(","),
    [error, fail] = useState("");
  if (slug === "sql-formatter") return <Sql />;
  const md = slug === "markdown-preview";
  let output = "";
  let invalid = false;
  if (!md && text.length <= 500000)
    try {
      output = convert(slug, text, delimiter);
    } catch (e) {
      invalid = true;
      output = e instanceof Error ? e.message : "Check your input.";
    }
  return (
    <fieldset disabled={!interactive} style={{ minWidth: 0 }}>
      {slug.startsWith("csv") && (
        <label>
          Delimiter
          <select value={delimiter} onChange={(e) => choose(e.target.value)}>
            <option value=",">Comma</option>
            <option value=";">Semicolon</option>
            <option value={"\t"}>Tab</option>
          </select>
        </label>
      )}
      <label>
        Open a local file (500 KB maximum)
        <input
          type="file"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            if (file.size > 500000) {
              set("");
              fail("File too large. Choose a smaller sample.");
              return;
            }
            try {
              set(await file.text());
              fail("");
            } catch {
              fail("Unable to read this file.");
            }
          }}
        />
      </label>
      {error && <p role="alert">{error}</p>}
      <label>
        Source
        <textarea
          rows={7}
          value={text}
          onChange={(e) => {
            fail("");
            set(e.target.value);
          }}
        />
      </label>
      {text.length > 500000 ? (
        <p>Use a smaller sample.</p>
      ) : md ? (
        <div
          key={text.slice(0, 60) + text.length}
          className={css.preview}
          role="status"
        >
          <Markdown source={text} />
        </div>
      ) : (
        <div data-invalid={invalid}>
          <Result text={output} />
        </div>
      )}
    </fieldset>
  );
}
