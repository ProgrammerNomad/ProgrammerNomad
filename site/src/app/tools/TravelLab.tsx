import { useEffect, useState } from "react";
import { Output, Options, Gauge } from "./Lab";
import { clock, settle } from "./lab-math";
import css from "./tools.module.css";
type Pair = [string, number];
const specs: Record<string, Pair[]> = {
  "battery-benchmark": [
    ["Start charge (%)", 95],
    ["End charge (%)", 80],
    ["Minutes unplugged", 45],
  ],
  "ride-split": [
    ["Rider 1 paid (INR)", 900],
    ["Rider 2 paid (INR)", 300],
    ["Rider 3 paid (INR)", 0],
  ],
  "road-stops": [
    ["Distance (km)", 360],
    ["Average speed (km/h)", 60],
    ["Break every (km)", 100],
    ["Break duration (min)", 20],
  ],
  "petrol-vs-electric": [
    ["Distance (km)", 300],
    ["Petrol mileage (km/L)", 20],
    ["INR per litre", 100],
    ["kWh per 100 km", 15],
    ["INR per kWh", 10],
    ["Charging efficiency (%)", 90],
  ],
  "remote-data": [
    ["Work days", 5],
    ["Calls (minutes per day)", 60],
    ["Call MB per minute", 8],
    ["Git sync (MB/day)", 30],
    ["Backups (MB/day)", 150],
    ["Packages once (MB)", 750],
    ["Allowance (GB)", 5],
  ],
  "photo-storage": [
    ["Days", 4],
    ["Photos per day", 200],
    ["MB per photo", 24],
    ["Video minutes per day", 10],
    ["Video Mbps", 100],
    ["Copies including originals", 2],
    ["Usable GB per card", 64],
  ],
  "workation-month": [
    ["Stay length (days)", 30],
    ["Rent (INR)", 16000],
    ["Desk (INR)", 3000],
    ["Internet (INR)", 800],
    ["Food per day (INR)", 350],
    ["Transport per day (INR)", 120],
    ["Budget (INR)", 35000],
  ],
  "luggage-balance": [
    ["Left pannier (kg)", 7],
    ["Right pannier (kg)", 5],
    ["Center load (kg)", 3],
    ["Move left to right (kg)", 0],
  ],
};
const tests: Pair[] = [
  ["Clean launch offline", 25],
  ["Local fixtures load", 20],
  ["Build completes", 20],
  ["Tests pass", 15],
  ["Docs open", 10],
  ["Recovery rehearsed", 10],
];
const zones = [
  "Asia/Kolkata",
  "Europe/London",
  "America/New_York",
  "Asia/Tokyo",
  "Australia/Sydney",
  "America/Los_Angeles",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Bangkok",
  "UTC",
];
function Meeting() {
  const [utc, set] = useState("2027-01-12T13:00"),
    [cities, pick] = useState(zones.slice(0, 3));
  const date = new Date(utc + "Z");
  const times =
    !utc || isNaN(+date)
      ? []
      : cities.map((zone) => {
          const time = date.toLocaleTimeString("en-GB", {
            timeZone: zone,
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
          });
          const hour = +time.slice(0, 2) + Number(time.slice(3)) / 60;
          return {
            zone,
            time,
            date: date.toLocaleDateString("en-GB", { timeZone: zone }),
            hour,
            open: hour >= 9 && hour < 18,
          };
        });
  return (
    <>
      <label>
        UTC start
        <input
          type="datetime-local"
          value={utc}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {cities.map((v, i) => (
        <Options
          key={i}
          name={"Clock " + (i + 1)}
          items={zones}
          value={v}
          set={(x) => pick(cities.map((c, j) => (i === j ? x : c)))}
        />
      ))}
      <Output
        error={!times.length}
        text={
          times.length
            ? times
                .map(
                  (x) =>
                    x.zone +
                    " · " +
                    x.date +
                    " " +
                    x.time +
                    (x.open ? " · work hours" : " · outside"),
                )
                .join("\n")
            : "Choose a UTC date and time"
        }
      >
        <div className={css.clocks}>
          {times.map((x, i) => (
            <div key={i}>
              <svg viewBox="0 0 100 100" aria-hidden>
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="var(--atlas-line)"
                  fill="none"
                />
                {Array.from({ length: 12 }, (_, j) => (
                  <path
                    key={j}
                    d="M50 6v6"
                    transform={"rotate(" + j * 30 + " 50 50)"}
                    stroke="currentColor"
                  />
                ))}
                {[x.hour * 30, (x.hour % 1) * 360].map((angle, j) => (
                  <path
                    key={j}
                    d={j ? "M50 50V16" : "M50 50V26"}
                    strokeWidth={j ? 2 : 5}
                    stroke={x.open ? "var(--lime)" : "var(--accent-travel)"}
                    style={{
                      transformOrigin: "50px 50px",
                      transform: "rotate(" + angle + "deg)",
                    }}
                  />
                ))}
              </svg>
              {x.time}
            </div>
          ))}
        </div>
      </Output>
    </>
  );
}
export function TravelLab({ slug }: { slug: string }) {
  const [fields, change] = useState(specs[slug] || []),
    [v, set] = useState(fields.map((x) => String(x[1]))),
    [start, time] = useState("08:00"),
    [mode, select] = useState("Editing"),
    [log, save] = useState<string[]>([]),
    [done, tick] = useState<number[]>([]);
  useEffect(() => {
    if (slug !== "road-stops") return;
    const n = Number(new URLSearchParams(location.hash.slice(1)).get("km"));
    if (n > 0 && n < 10000) set((old) => [String(n), ...old.slice(1)]);
  }, [slug]);
  if (slug === "world-meeting") return <Meeting />;
  if (slug === "offline-score") {
    const score = done.reduce((n, i) => n + tests[i][1], 0);
    return (
      <>
        {tests.map(([name, w], i) => (
          <label key={name}>
            <input
              type="checkbox"
              checked={done.includes(i)}
              onChange={(e) =>
                tick(
                  e.target.checked ? [...done, i] : done.filter((x) => x !== i),
                )
              }
            />{" "}
            {name} · {w}
            {i < 4 ? " (blocking)" : ""}
          </label>
        ))}
        <Output
          text={
            score +
            "/100 · " +
            (4 - done.filter((i) => i < 4).length) +
            " blockers\n" +
            tests
              .filter((_, i) => !done.includes(i))
              .map((x) => "Rehearse " + x[0])
              .join("\n")
          }
        >
          <div className={css.track}>
            <span style={{ transform: "scaleX(" + score / 100 + ")" }} />
          </div>
        </Output>
      </>
    );
  }
  const [a, b, c, d, e, f, g] = v.map(Number),
    sum = (x: number[]) => x.reduce((a, b) => a + b, 0),
    fmt = (n: number) => +n.toFixed(2);
  let err = v.some(
      (x) =>
        !x ||
        !Number.isFinite(+x) ||
        +x < 0 ||
        +x > 1e7 ||
        (+x > 0 && +x < 0.0001),
    )
      ? "Use nonnegative numbers up to 10 million."
      : "",
    text = "",
    rows: Pair[] = [],
    csv: string | undefined,
    record = "";
  if (!err)
    switch (slug) {
      case "battery-benchmark": {
        if (a > 100 || a <= b || !c) {
          err = "Start above end, at most 100%. Use positive minutes.";
          break;
        }
        const rate = ((a - b) * 60) / c;
        record = [mode, a, b, c, fmt(rate)].join(",");
        rows = log.map((x, i) => [
          "Run " + (i + 1) + " " + x.split(",")[0],
          Number(x.split(",")[4]),
        ]);
        rows.push(["Current " + mode, rate]);
        text =
          fmt(rate) +
          " percentage points per hour · " +
          fmt(100 / rate) +
          " hours estimated from full\n" +
          log.length +
          " saved in this session";
        csv = [
          "workload,start,end,minutes,points_per_hour",
          ...log,
          ...(log.at(-1) === record ? [] : [record]),
        ].join("\n");
        break;
      }
      case "ride-split": {
        const paid = v.map((x) => Math.round(+x * 100));
        if (v.some((x, i) => Math.abs(+x * 100 - paid[i]) > 0.00001)) {
          err = "Use at most two decimal places.";
          break;
        }
        rows = paid.map((n, i) => ["Rider " + (i + 1), n / 100]);
        text =
          "Total ₹" +
          sum(paid) / 100 +
          " · average ₹" +
          (sum(paid) / 100 / paid.length).toFixed(2) +
          "\n" +
          (settle(paid).join("\n") || "All settled");
        break;
      }
      case "road-stops": {
        if (!start || !a || !b || !c || a / c > 101) {
          err =
            "Enter positive distance, speed and interval with at most 100 breaks.";
          break;
        }
        const stops = Math.ceil(a / c) - 1,
          origin = Number(start.slice(0, 2)) * 60 + Number(start.slice(3));
        const drive = (a / b) * 60;
        rows = [
          ["Driving minutes", drive],
          ["Break minutes", stops * d],
        ];
        text =
          stops +
          (stops === 1 ? " break" : " breaks") +
          " · arrival " +
          clock(origin + drive + stops * d) +
          "\n" +
          Array.from(
            { length: stops },
            (_, i) =>
              fmt((i + 1) * c) +
              " km · " +
              clock(origin + (((i + 1) * c) / b) * 60 + i * d),
          ).join("\n");
        break;
      }
      case "petrol-vs-electric": {
        if (!b || !f || f > 100) {
          err = "Use positive mileage and efficiency up to 100%.";
          break;
        }
        const petrol = (a * c) / b,
          ev = (a * d * e) / f;
        rows = [
          ["Petrol INR", petrol],
          ["Electricity INR", ev],
        ];
        text =
          "Petrol ₹" +
          fmt(petrol) +
          " · electric ₹" +
          fmt(ev) +
          "\n" +
          (petrol === ev
            ? "Equal costs"
            : (ev < petrol ? "Electric" : "Petrol") +
              " saves ₹" +
              fmt(Math.abs(petrol - ev)));
        break;
      }
      case "remote-data": {
        if (!Number.isInteger(a) || a < 1 || b > 1440) {
          err = "Use whole work days and at most 1440 minutes.";
          break;
        }
        rows = [
          ["Calls MB", a * b * c],
          ["Git MB", a * d],
          ["Backup MB", a * e],
          ["Packages MB", f],
        ];
        const gb = sum(rows.map((x) => x[1])) / 1000;
        text =
          gb.toFixed(3) +
          " GB required · " +
          Math.abs(g - gb).toFixed(3) +
          (gb > g ? " GB over" : " GB left");
        break;
      }
      case "photo-storage": {
        if (
          !Number.isInteger(a) ||
          !Number.isInteger(b) ||
          !Number.isInteger(f) ||
          !a ||
          !g ||
          !f ||
          d > 1440
        ) {
          err =
            "Use whole days, photos and copies, positive card size and valid minutes.";
          break;
        }
        const photo = (a * b * c) / 1000,
          video = (a * d * 60 * e) / 8000,
          size = photo + video;
        rows = [
          ["Photos GB", photo],
          ["Video GB", video],
          ["Extra copies GB", size * (f - 1)],
        ];
        text =
          fmt(size * f) +
          " GB including copies · " +
          Math.ceil(size / g) +
          " cards for originals";
        break;
      }
      case "workation-month": {
        if (!Number.isInteger(a) || !a) {
          err = "Choose a positive whole number of days.";
          break;
        }
        rows = [
          ["Rent", b],
          ["Desk", c],
          ["Internet", d],
          ["Food", a * e],
          ["Transport", a * f],
        ];
        const total = b + c + d + a * (e + f);
        text =
          "₹" +
          fmt(total) +
          " total · ₹" +
          fmt(total / a) +
          " daily · ₹" +
          fmt(Math.abs(g - total)) +
          (total > g ? " over budget" : " left");
        break;
      }
      case "luggage-balance": {
        if (d > a) {
          err = "Transfer cannot exceed the left load.";
          break;
        }
        rows = [
          ["Left kg", a - d],
          ["Right kg", b + d],
          ["Center kg", c],
        ];
        const delta = fmt(a - b - 2 * d);
        text =
          fmt(a + b + c) +
          " kg total · " +
          (delta
            ? "Move " +
              Math.abs(delta / 2) +
              " kg " +
              (delta > 0 ? "left to right" : "right to left")
            : "Balanced sides");
        break;
      }
    }
  return (
    <>
      {slug === "battery-benchmark" && (
        <>
          <p>
            Example readings. Replace them with your measurements. Reset clears
            the session.
          </p>
          <Options
            name="Workload"
            items={["Editing", "Build", "Video call", "Idle"]}
            value={mode}
            set={select}
          />
        </>
      )}
      {slug === "road-stops" && (
        <label>
          Leave at
          <input
            type="time"
            value={start}
            onChange={(e) => time(e.target.value)}
          />
        </label>
      )}
      <div className={css.fields}>
        {fields.map(([name], i) => (
          <label key={name}>
            {name}
            <input
              type="number"
              min={0}
              step="any"
              value={v[i]}
              onChange={(e) =>
                set(v.map((old, j) => (i === j ? e.target.value : old)))
              }
            />
          </label>
        ))}
      </div>
      {slug === "ride-split" && (
        <div className={css.actions}>
          <button
            disabled={v.length >= 12}
            onClick={() => {
              set([...v, "0"]);
              change([
                ...fields,
                ["Rider " + (v.length + 1) + " paid (INR)", 0],
              ]);
            }}
          >
            Add rider
          </button>
          <button
            disabled={v.length <= 2}
            onClick={() => {
              set(v.slice(0, -1));
              change(fields.slice(0, -1));
            }}
          >
            Remove rider
          </button>
        </div>
      )}
      {record && (
        <button
          disabled={log.length >= 20}
          onClick={() => save([...log, record])}
        >
          Save run
        </button>
      )}
      <Output text={err || text} error={!!err} download={csv}>
        {!err && slug === "road-stops" && (
          <svg viewBox="0 0 320 48" aria-hidden>
            <path
              d="M10 24H310"
              stroke="var(--lime)"
              className={css.trace}
              pathLength={1}
              key={text}
            />
            {Array.from({ length: Math.ceil(a / c) - 1 }, (_, i) => (
              <circle
                key={i}
                cx={10 + (300 * c * (i + 1)) / a}
                cy={24}
                r={3}
                fill="currentColor"
              />
            ))}
          </svg>
        )}
        {!err && slug === "luggage-balance" && (
          <svg viewBox="0 0 320 84" aria-hidden>
            <path d="M144 74L160 42 176 74Z" fill="var(--atlas-line)" />
            <path
              d="M45 42H275"
              stroke="var(--lime)"
              strokeWidth={5}
              style={{
                transformOrigin: "160px 42px",
                transform:
                  "rotate(" +
                  Math.max(-16, Math.min(16, (b - a + 2 * d) * 4)) +
                  "deg)",
              }}
            />
          </svg>
        )}
        {!err && <Gauge rows={rows} />}
      </Output>
    </>
  );
}
