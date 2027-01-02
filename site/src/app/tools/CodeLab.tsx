import { useEffect, useState, type ReactNode } from "react";
import Papa from "papaparse";
import { Output, Options, Gauge } from "./Lab";
import css from "./tools.module.css";
import { diff, cron } from "./lab-math";
type Props = { slug: string };
function Matrix({ rows }: { rows: string[][] }) {
  return (
    <div className={css.preview} key={JSON.stringify(rows)}>
      <table>
        <thead>
          <tr>
            {rows[0].map((v, i) => (
              <th key={i}>{v}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(1, 21).map((r, i) => (
            <tr key={i}>
              {r.map((v, j) => (
                <td key={j}>{v}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function DataLab({ slug }: Props) {
  const [a, set] = useState(
      slug === "json-to-csv"
        ? '[{"city":"Leh","km":45},{"city":"Kullu","km":12}]'
        : slug === "cron-visualizer"
          ? "30 8 * * 1-5"
          : '{"city":"Leh","km":45}',
    ),
    [b, change] = useState('{"city":"Leh","km":52,"night":true}'),
    [date, pick] = useState("2027-01-01"),
    [grid, edit] = useState([
      ["City", "Nights"],
      ["Leh", "2"],
      ["Kullu", "1"],
    ]),
    [align, choose] = useState("Left");
  let text = "",
    error = false,
    view: ReactNode = null;
  try {
    if (slug === "json-diff") {
      const changes = diff(JSON.parse(a), JSON.parse(b));
      text = changes.join("\n") || "Identical JSON";
      view = (
        <Gauge
          rows={[
            ["Added", changes.filter((x) => x.startsWith("+")).length],
            ["Removed", changes.filter((x) => x.startsWith("-")).length],
            ["Updated", changes.filter((x) => !/^[-+]/.test(x)).length],
          ]}
        />
      );
    } else if (slug === "json-to-csv") {
      const data = JSON.parse(a);
      if (
        !Array.isArray(data) ||
        !data.length ||
        data.length > 500 ||
        data.some((x) => !x || Array.isArray(x) || typeof x !== "object")
      )
        throw Error("Use 1 to 500 objects in an array.");
      const keys = [...new Set(data.flatMap((x) => Object.keys(x)))];
      if (!keys.length || keys.length > 60)
        throw Error("Use 1 to 60 distinct columns.");
      const rows = [
        keys,
        ...data.map((x) =>
          keys.map((k) =>
            !Object.hasOwn(x, k) || x[k] == null
              ? ""
              : typeof x[k] === "object"
                ? JSON.stringify(x[k])
                : String(x[k]),
          ),
        ),
      ];
      text = Papa.unparse(rows, { escapeFormulae: true });
      view = (
        <>
          <p>{data.length} rows · preview up to 20</p>
          <Matrix rows={rows} />
        </>
      );
    } else if (slug === "markdown-table") {
      const row = (v: string[]) =>
        "| " +
        v
          .map((x) => x.replaceAll("\\", "\\\\").replaceAll("|", "\\|"))
          .join(" | ") +
        " |";
      text = [
        row(grid[0]),
        row(
          grid[0].map(() =>
            align === "Left" ? ":---" : align === "Right" ? "---:" : ":---:",
          ),
        ),
        ...grid.slice(1).map(row),
      ].join("\n");
      view = (
        <div
          style={{
            textAlign:
              align === "Left"
                ? "left"
                : align === "Right"
                  ? "right"
                  : "center",
          }}
        >
          <Matrix rows={grid} />
        </div>
      );
    } else {
      const result = cron(a, date);
      text = result.count + " runs in 42 days · UTC\n" + result.runs.join("\n");
      view = (
        <div className={css.calendar}>
          {result.days.map((d) => (
            <span
              key={d.iso}
              data-on={d.active}
              title={d.iso}
              aria-label={d.iso + (d.active ? " scheduled" : " idle")}
            >
              {d.iso.slice(-2)}
            </span>
          ))}
        </div>
      );
    }
  } catch (e) {
    error = true;
    text = (e as Error).message;
  }
  return (
    <>
      {slug === "markdown-table" ? (
        <>
          {grid.map((r, i) => (
            <div key={i} className={css.fields}>
              {r.map((v, j) => (
                <label key={j}>
                  {i ? "Row " + i : "Header"} · {j + 1}
                  <input
                    value={v}
                    maxLength={160}
                    onChange={(e) =>
                      edit(
                        grid.map((x, k) =>
                          k !== i
                            ? x
                            : x.map((y, l) => (l === j ? e.target.value : y)),
                        ),
                      )
                    }
                  />
                </label>
              ))}
            </div>
          ))}
          <div className={css.actions}>
            <button
              disabled={grid.length >= 21}
              onClick={() => edit([...grid, grid[0].map(() => "")])}
            >
              Add row
            </button>
            <button
              disabled={grid.length <= 2}
              onClick={() => edit(grid.slice(0, -1))}
            >
              Remove row
            </button>
            <button
              disabled={grid[0].length >= 6}
              onClick={() => edit(grid.map((x) => [...x, ""]))}
            >
              Add column
            </button>
            <button
              disabled={grid[0].length <= 1}
              onClick={() => edit(grid.map((x) => x.slice(0, -1)))}
            >
              Remove column
            </button>
          </div>
          <Options
            name="Alignment"
            items={["Left", "Center", "Right"]}
            value={align}
            set={choose}
          />
        </>
      ) : slug === "cron-visualizer" ? (
        <>
          <label>
            Cron expression
            <input
              maxLength={120}
              value={a}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          <label>
            First day in UTC
            <input
              type="date"
              value={date}
              onChange={(e) => pick(e.target.value)}
            />
          </label>
        </>
      ) : (
        <>
          <label>
            {slug === "json-diff" ? "Original JSON" : "JSON array"}
            <textarea
              rows={4}
              maxLength={24000}
              value={a}
              onChange={(e) => set(e.target.value)}
            />
          </label>
          {slug === "json-diff" && (
            <label>
              Revised JSON
              <textarea
                rows={4}
                maxLength={24000}
                value={b}
                onChange={(e) => change(e.target.value)}
              />
            </label>
          )}
        </>
      )}
      <Output text={text} error={error}>
        {view}
      </Output>
    </>
  );
}
const status: Record<string, string> = {
  "200 OK": "Read the returned representation.",
  "201 Created": "Inspect Location for the new resource.",
  "204 No Content": "Finish without parsing a body.",
  "301 Moved Permanently": "Check the permanent Location.",
  "302 Found": "Follow the temporary Location.",
  "304 Not Modified": "Reuse the matching cached representation.",
  "400 Bad Request": "Correct the request format.",
  "401 Unauthorized": "Check the authentication challenge.",
  "403 Forbidden": "Check access permissions.",
  "404 Not Found": "Check the resource URL.",
  "409 Conflict": "Compare current and submitted versions.",
  "429 Too Many Requests": "Respect Retry-After when present.",
  "500 Internal Server Error": "Record the request ID for investigation.",
  "502 Bad Gateway": "Inspect the upstream response.",
  "503 Service Unavailable": "Check Retry-After before another attempt.",
};
const markers = "<<<<<<< local\nLeh\n=======\nKullu\n>>>>>>> remote";
export function CodeLab({ slug }: Props) {
  const [mode, set] = useState(
      slug === "flexbox-playground"
        ? "row"
        : slug === "sql-joins"
          ? "INNER"
          : slug === "http-status"
            ? "200 OK"
            : "Timer first",
    ),
    [n, update] = useState(3),
    [gap, space] = useState(12),
    [span, resize] = useState(2),
    [justify, move] = useState("center"),
    [align, place] = useState("center"),
    [wrap, toggle] = useState(true),
    [playing, play] = useState(false),
    [stage, step] = useState(0),
    [code, edit] = useState(markers),
    [done, finish] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      step(stage + 1);
      if (stage >= 5) play(false);
    }, 360);
    return () => clearTimeout(timer);
  }, [playing, stage]);
  const range = (
    name: string,
    v: number,
    setter: (n: number) => void,
    max: number,
    min = 1,
  ) => (
    <label>
      {name} · {v}
      <input
        type="range"
        min={min}
        max={max}
        value={v}
        onChange={(e) => setter(+e.target.value)}
      />
    </label>
  );
  const buttons = (choices: string[], apply: (v: string) => void) => (
    <div className={css.actions}>
      {choices.map((x) => (
        <button key={x} onClick={() => apply(x)}>
          {x}
        </button>
      ))}
    </div>
  );
  if (slug.includes("playground")) {
    const grid = slug === "css-grid-playground",
      columns = "repeat(" + n + ", minmax(0, 1fr))",
      size = Math.min(span, n);
    return (
      <>
        {grid ? (
          <>
            {range("Columns", n, update, 5)}
            {range("First tile span", span, resize, 5)}
          </>
        ) : (
          <>
            <Options
              name="Direction"
              items={["row", "column", "row-reverse", "column-reverse"]}
              set={set}
              value={mode}
            />
            <Options
              name="Justify"
              items={[
                "center",
                "space-between",
                "space-around",
                "flex-start",
                "flex-end",
              ]}
              value={justify}
              set={move}
            />
            <Options
              name="Align"
              items={["center", "stretch", "flex-start", "flex-end"]}
              value={align}
              set={place}
            />
            <label>
              <input
                type="checkbox"
                checked={wrap}
                onChange={(e) => toggle(e.target.checked)}
              />{" "}
              Wrap items
            </label>
          </>
        )}
        {range("Gap in px", gap, space, 28, 0)}
        <Output
          text={
            grid
              ? ".cards { display: grid; grid-template-columns: " +
                columns +
                "; gap: " +
                gap +
                "px; }\n.cards > :first-child { grid-column: span " +
                size +
                "; }"
              : ".cards { display: flex; flex-flow: " +
                mode +
                " " +
                (wrap ? "wrap" : "nowrap") +
                "; justify-content: " +
                justify +
                "; align-items: " +
                align +
                "; gap: " +
                gap +
                "px; }"
          }
        >
          <div
            key={[mode, n, span, justify, align, String(wrap)].join()}
            className={css.layoutDemo}
            style={
              grid
                ? { display: "grid", gridTemplateColumns: columns, gap }
                : {
                    display: "flex",
                    gap,
                    flexDirection: mode as React.CSSProperties["flexDirection"],
                    justifyContent: justify,
                    alignItems: align,
                    flexWrap: wrap ? "wrap" : "nowrap",
                  }
            }
          >
            {Array.from({ length: 6 }, (_, i) => (
              <b
                key={i}
                style={
                  grid
                    ? { gridColumn: i === 0 ? "span " + size : undefined }
                    : { flexBasis: "48px" }
                }
              >
                {i + 1}
              </b>
            ))}
          </div>
        </Output>
      </>
    );
  }
  if (slug === "merge-conflict") {
    const bad = !code.trim() || /^(<{7}|={7}|>{7})/m.test(code);
    return (
      <>
        {buttons(["Local", "Remote", "Both"], (x) => {
          edit(x === "Both" ? "Leh\nKullu" : x === "Local" ? "Leh" : "Kullu");
          finish(false);
        })}
        <label>
          Route file
          <textarea
            rows={6}
            value={code}
            maxLength={4000}
            onChange={(e) => {
              edit(e.target.value);
              finish(false);
            }}
          />
        </label>
        <button disabled={bad || done} onClick={() => finish(true)}>
          Stage resolution
        </button>
        <Output
          error={bad}
          text={
            bad
              ? "Resolve the conflict markers"
              : (done ? "Staged locally" : "Ready to stage") + "\n" + code
          }
        >
          <Gauge
            rows={[
              ["Resolved", +!bad],
              ["Staged", +done],
            ]}
          />
        </Output>
      </>
    );
  }
  if (slug === "http-status")
    return (
      <>
        <Options
          name="Response"
          value={mode}
          set={set}
          items={Object.keys(status)}
        />
        <Output text={"HTTP " + mode + "\n" + status[mode]}>
          <div key={mode} className={css.flow}>
            <b>Request</b>
            <b>{mode.slice(0, 3)}</b>
            <b>Client</b>
          </div>
        </Output>
      </>
    );
  if (slug === "sql-joins") {
    const right = [1, n],
      left = [1, 2],
      pairs = left.flatMap((id) =>
        right
          .map((k, j) =>
            k === id
              ? [String(id), id === 1 ? "Leh" : "Kullu", "B" + (j + 1)]
              : [],
          )
          .filter((a) => a.length),
      );
    if (["FULL", "LEFT"].includes(mode))
      for (const k of left)
        if (!right.includes(k))
          pairs.push([String(k), k === 1 ? "Leh" : "Kullu", "NULL"]);
    if (["FULL", "RIGHT"].includes(mode) && n === 3)
      pairs.push(["NULL", "NULL", "B2"]);
    return (
      <>
        <Options
          name="Join"
          value={mode}
          set={set}
          items={["INNER", "LEFT", "RIGHT", "FULL"]}
        />
        {range("Booking B2 city ID", n, update, 3)}
        <Matrix
          rows={[
            ["City ID", "City"],
            ["1", "Leh"],
            ["2", "Kullu"],
          ]}
        />
        <Matrix
          rows={[
            ["Booking", "City ID"],
            ["B1", "1"],
            ["B2", String(n)],
          ]}
        />
        <Output
          text={
            "SELECT c.id,c.city,b.booking FROM cities c " +
            mode +
            " JOIN bookings b ON c.id=b.city_id;\n" +
            pairs.length +
            " rows\n" +
            pairs.map((x) => x.join(" | ")).join("\n")
          }
        >
          <Matrix rows={[["ID", "City", "Booking"], ...pairs]} />
        </Output>
      </>
    );
  }
  const timer = 'setTimeout(() => log("timer"), 0)',
    promise = 'Promise.resolve().then(() => log("promise"))';
  const t = mode === "Timer first",
    lines = [
      'log("start")',
      t ? timer : promise,
      t ? promise : timer,
      'log("end")',
    ];
  return (
    <>
      <Options
        name="Registration order"
        items={["Timer first", "Promise first"]}
        value={mode}
        set={(v) => {
          set(v);
          play(false);
          step(0);
        }}
      />
      <div className={css.screen}>
        <pre>{lines.join("\n")}</pre>
      </div>
      <div className={css.actions}>
        <button disabled={playing || !stage} onClick={() => step(stage - 1)}>
          Back
        </button>
        <button
          disabled={playing || stage === 6}
          onClick={() => step(stage + 1)}
        >
          Next step
        </button>
        <button
          disabled={playing}
          onClick={() => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
              step(6);
            else {
              step(0);
              play(true);
            }
          }}
        >
          Run all
        </button>
      </div>
      <Output
        text={
          "Step " +
          stage +
          " / 6 · " +
          (stage === 0
            ? "Ready"
            : stage <= 4
              ? lines[stage - 1]
              : stage === 5
                ? "Drain microtasks"
                : "Run timer") +
          "\nConsole: " +
          ["start", "end", "promise", "timer"]
            .slice(0, stage <= 3 ? Number(stage > 0) : stage - 2)
            .join(" → ")
        }
      >
        <Gauge
          rows={[
            ["Script", +(stage > 0 && stage < 4)],
            ["Microtasks", +(stage >= (t ? 3 : 2) && stage < 5)],
            ["Timers", +(stage >= (t ? 2 : 3) && stage < 6)],
          ]}
        />
      </Output>
    </>
  );
}
