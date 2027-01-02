import { useEffect, useState } from "react";
import css from "./tools.module.css";
type Reply = { error?: string; rows?: string[][]; hits?: [number, number][] };
export default function Query({ sql }: { sql: boolean }) {
  const [pattern, set] = useState(
      sql
        ? "SELECT city, sum(km) AS total FROM legs GROUP BY city ORDER BY total DESC"
        : "[0-9]{4}",
    ),
    [flags, flag] = useState("g"),
    [input, change] = useState("IMG_2025_Leh.jpg\nIMG_2026_Kullu.jpg"),
    [reply, show] = useState<Reply>({});
  useEffect(() => {
    show({});
    let worker: Worker, timeout: ReturnType<typeof setTimeout>;
    const timer = setTimeout(() => {
      worker = new Worker("/tools/lab-worker.js");
      function finish(data: Reply) {
        show(data);
        worker.terminate();
        clearTimeout(timeout);
      }
      timeout = setTimeout(
        () =>
          finish({
            error: "Time limit reached. Simplify the expression and retry.",
          }),
        sql ? 5000 : 600,
      );
      worker.onerror = () =>
        finish({ error: "Worker unavailable. Reload this page." });
      worker.onmessage = (e) => finish(e.data);
      worker.postMessage({ sql, pattern, flags, input });
      return;
    }, 240);
    return () => {
      clearTimeout(timer);
      clearTimeout(timeout);
      worker?.terminate();
    };
  }, [pattern, flags, input, sql]);
  const { error, rows, hits } = reply;
  return (
    <>
      <label>
        {sql ? "SQL query" : "Pattern"}
        <textarea
          rows={sql ? 4 : 2}
          maxLength={2000}
          value={pattern}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {sql ? (
        <p>
          legs(city, km, cost) · Fictional rows in INR
          <br />
          Leh / 12 / 300 · Leh / 20 / 500 · Kullu / 45 / 650
        </p>
      ) : (
        <>
          <label>
            Flags
            <input
              value={flags}
              maxLength={8}
              onChange={(e) => flag(e.target.value)}
            />
          </label>
          <label>
            Sample text
            <textarea
              rows={4}
              maxLength={16000}
              value={input}
              onChange={(e) => change(e.target.value)}
            />
          </label>
        </>
      )}
      <div data-invalid={!!error || (!hits && !rows)} className={css.screen}>
        {hits && (
          <pre key={pattern + flags + input} className={css.preview}>
            {hits.map(([a, b], i) => (
              <span key={i}>
                {input.slice(hits[i - 1]?.[1] ?? 0, a)}
                <mark>{input.slice(a, b) || "∅"}</mark>
              </span>
            ))}
            {input.slice(hits.at(-1)?.[1] ?? 0)}
          </pre>
        )}
        {rows && (
          <div className={css.preview} key={pattern}>
            <table>
              <thead>
                <tr>
                  {rows[0].map((c, i) => (
                    <th key={i}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map((r, i) => (
                  <tr key={i}>
                    {r.map((v, j) => (
                      <td key={j}>{v}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div
          role="status"
          data-result={rows?.map((row) => row.join("\t")).join("\n")}
        >
          <pre>
            {error ??
              (hits
                ? hits.length +
                  (hits.length === 1 ? " match" : " matches") +
                  (hits.length === 200 ? " (limit)" : "") +
                  "\n" +
                  hits
                    .map(([a, b]) => a + ".." + b + " " + input.slice(a, b))
                    .join("\n")
                : rows
                  ? rows.length -
                    1 +
                    (rows.length === 2 ? " row shown" : " rows shown")
                  : "Running…")}
          </pre>
        </div>
      </div>
    </>
  );
}
