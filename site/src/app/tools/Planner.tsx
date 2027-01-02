"use client";
import { useEffect, useState } from "react";
import { Bike } from "@/components/layout/FooterLandscape";
import { planners, type Report, type Values } from "./planners";
import css from "./tools.module.css";
export default function Planner({ slug }: { slug: string }) {
  const [interactive, enable] = useState(false);
  useEffect(() => enable(true), []);
  const plan = planners[slug],
    spec = Object.entries(plan.fields);
  const [values, set] = useState<Values>(() =>
      Object.fromEntries(
        spec.map(([k, v]) => [k, String(Array.isArray(v) ? v[0] : v)]),
      ),
    ),
    [done, tick] = useState<string[]>([]);
  const [scenario, choose] = useState("Motorcycle");
  const presets: Record<string, number[]> = {
    Motorcycle: [3, 60, 15, 3, 600, 2, 6, 7, 1800, 3000, 9000],
    Train: [1, 54, 12, 2, 0, 0, 3, 5, 500, 1400, 2200],
    Camping: [2, 48, 16, 3, 0, 0, 8, 7, 700, 1800, 4000],
    International: [7, 72, 12, 4, 1200, 6, 6, 7, 4400, 30000, 65000],
  };
  const tripInputs = () =>
    Object.fromEntries(
      Object.entries(values).filter(
        ([k]) => !["Stack", "Connection"].includes(k),
      ),
    );
  useEffect(() => {
    if (slug !== "trip-lab") return;
    const params = new URLSearchParams(location.hash.slice(1));
    const numbers = params.getAll("v");
    if (
      numbers.length !== 11 ||
      !numbers.every((x) => /^\d{1,10}(\.\d+)?$/.test(x) && +x <= 1e9)
    )
      return;
    let i = 0;
    set(
      Object.fromEntries(
        Object.entries(planners[slug].fields).map(([k, field]) => [
          k,
          Array.isArray(field)
            ? (field[Number(params.get(k))] ?? field[0])
            : numbers[i++],
        ]),
      ),
    );
    choose("Shared");
  }, [slug]);
  const [notice, note] = useState("");
  let result: Report;
  let invalid = false;
  try {
    const n = spec
      .filter(([, v]) => typeof v === "number")
      .map(([k]) => {
        const x = Number(values[k]);
        if (
          !values[k] ||
          !Number.isFinite(x) ||
          x < 0 ||
          x > 1e9 ||
          (x > 0 && x < 0.000001)
        )
          throw Error(
            "Enter a nonnegative number up to one billion with at most six decimal places.",
          );
        return x;
      });
    result = plan.run(values, n, done);
  } catch (e) {
    invalid = true;
    result = {
      text: e instanceof Error ? e.message : "Check the inputs.",
      progress: 0,
    };
  }
  const trip = slug === "trip-lab",
    fraction = result.progress ?? 1,
    max = Math.max(...(result.bars || []).map(([, n]) => n), 1);
  return (
    <fieldset
      data-invalid={invalid}
      data-ready={trip && !invalid && fraction === 1}
      disabled={!interactive}
      style={{ minWidth: 0 }}
    >
      {trip && (
        <svg viewBox="0 0 600 164" className={css.land} aria-hidden="true">
          <circle cx="458" cy="52" r="32" fill="var(--accent-travel)" />
          <path
            d="M0 122L94 66 126 83 198 32 223 51 264 10 302 44 349 97 391 65 443 106 526 56 600 109V153H0Z"
            fill="var(--canvas)"
            stroke="var(--text-muted)"
          />
          <path
            d="M198 32L191 60 208 53 223 51 264 10 251 42 273 35 302 44 264 10 223 51Z"
            fill="var(--paper)"
          />
          {[18, 42, 384, 544, 568].map((x, i) => (
            <path
              key={x}
              transform={
                "translate(" + x + " 144) scale(" + (i % 2 ? 0.72 : 1) + ")"
              }
              d="M0 0V-12H-15L-6 -27H-11L0 -51 11 -27H6L15 -12H0"
              fill="var(--text-muted)"
              stroke="var(--text-muted)"
            />
          ))}
          <path d="M0 145H600" stroke="var(--atlas-line)" />
          <path
            d="M0 145H600"
            stroke="var(--lime)"
            strokeWidth={3}
            style={{ transform: "scaleX(" + fraction + ")" }}
          />
          <g style={{ transform: "translateX(" + fraction * 500 + "px)" }}>
            <g
              transform="translate(6 84) scale(.56)"
              fill="var(--surface)"
              stroke="var(--lime)"
              strokeWidth={3}
            >
              <Bike />
            </g>
          </g>
        </svg>
      )}
      {trip && (
        <p className={css.score}>
          {Math.round(fraction * 100)}% ready · {Math.round(fraction * 8)} of 8
          checks
        </p>
      )}
      {trip && (
        <>
          <div className={css.actions}>
            {Object.entries(presets).map(([name, nums]) => (
              <button
                key={name}
                aria-pressed={name === scenario}
                onClick={() => {
                  let i = 0;
                  set(
                    Object.fromEntries(
                      spec.map(([k, field]) => [
                        k,
                        Array.isArray(field)
                          ? k === "Connection"
                            ? field[
                                name === "Train" || name === "Camping"
                                  ? 2
                                  : name === "International"
                                    ? 1
                                    : 0
                              ]
                            : field[0]
                          : String(nums[i++]),
                      ]),
                    ),
                  );
                  choose(name);
                  tick([]);
                  note("");
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <p>
            Example settings in INR. Switching scenarios resets the checks. Each
            day assumes a full recharge.
          </p>
        </>
      )}
      <div className={css.fields}>
        {spec.map(([k, v]) => {
          const change = (x: string) => {
            set({ ...values, [k]: x });
            choose("Custom");
            note("");
          };
          return (
            <label key={k}>
              {k}
              {Array.isArray(v) ? (
                <select
                  value={values[k]}
                  onChange={(e) => change(e.target.value)}
                >
                  {v.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </select>
              ) : (
                <input
                  value={values[k]}
                  onChange={(e) => change(e.target.value)}
                  type={
                    typeof v === "number"
                      ? "number"
                      : k === "UTC date"
                        ? "date"
                        : k === "UTC time"
                          ? "datetime-local"
                          : "text"
                  }
                  step={typeof v === "number" ? "any" : undefined}
                />
              )}
            </label>
          );
        })}
      </div>
      {plan.checks?.map((t) => (
        <label key={t}>
          <input
            type="checkbox"
            checked={done.includes(t)}
            onChange={(e) =>
              tick(
                e.target.checked ? [...done, t] : done.filter((a) => a !== t),
              )
            }
          />{" "}
          {t}
        </label>
      ))}
      <div role="status" className={css.screen}>
        <div className={css.bar} aria-hidden>
          <i key={result.text} style={{ width: fraction * 100 + "%" }} />
        </div>
        <pre>{result.text}</pre>
      </div>
      {result.bars && (
        <dl className={css.chart}>
          {result.bars.map(([k, n]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>
                {+n.toFixed(2)}
                {trip ? "%" : ""}
              </dd>
              <div className={css.track}>
                <span
                  style={{
                    transform: "scaleX(" + n / (trip ? 100 : max) + ")",
                  }}
                />
              </div>
            </div>
          ))}
        </dl>
      )}
      {trip && (
        <div className={css.actions}>
          <button
            data-print-plan
            disabled={invalid}
            onClick={() => window.print()}
          >
            Print plan ↗
          </button>
          <button
            data-share-scenario
            disabled={invalid}
            onClick={async () => {
              const params = new URLSearchParams();
              Object.values(tripInputs()).forEach((x) =>
                params.append("v", String(+x)),
              );
              for (const [k, v] of spec)
                if (Array.isArray(v))
                  params.set(k, String(v.indexOf(values[k])));
              try {
                await navigator.clipboard.writeText(
                  location.origin + location.pathname + "#" + params.toString(),
                );
                note("Link copied with estimates. Checks stay private.");
              } catch {
                note("Clipboard unavailable.");
              }
            }}
          >
            Copy scenario link
          </button>
          <small aria-live="polite">{notice}</small>
        </div>
      )}
    </fieldset>
  );
}
