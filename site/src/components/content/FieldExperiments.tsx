"use client";

import Image from "next/image";
import { useState } from "react";
import { projectDestination } from "@/components/hero/poster-projection";
import type { TravelDestination } from "@/lib/travel/destinations";
import css from "./FieldExperiments.module.css";

const frames = [
  [
    "A forested valley with a road in the lower right",
    "The road is easy to miss. Start here and the valley gets the first word.",
  ],
  [
    "Pines along the face of a granite ridge",
    "The trees give the rock a scale. Cover the lower half and the cliff could be any size.",
  ],
  [
    "A bend cut into snow beside exposed rock",
    "Follow the grey strip on the left. It disappears just as the road becomes the subject.",
  ],
  [
    "A rider standing behind a loaded motorcycle",
    "The blue bag, the yellow roll and a pair of boots. Suddenly the empty road has an owner.",
  ],
];

export function PangiEdit() {
  const [index, select] = useState(0);
  const [reverse, setReverse] = useState(false);
  const order = reverse ? [3, 2, 1, 0] : [0, 1, 2, 3];
  return (
    <section className={css.panel} aria-label="Edit the Pangi photographs">
      <div className={css.controls}>
        {["Valley first", "Rider first"].map((name, i) => (
          <button
            key={name}
            aria-pressed={reverse === Boolean(i)}
            onClick={() => {
              setReverse(Boolean(i));
              select(0);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className={css.viewer}>
        <Image
          key={order[index]}
          className={css.reveal}
          fill
          sizes="(max-width:760px) 94vw, 720px"
          src={`/images/travel/pangi-lahaul-2026/0${order[index] + 1}.jpg`}
          alt={frames[order[index]][0]}
          style={{ objectFit: "contain" }}
        />
      </div>
      <div className={css.strip}>
        {order.map((n, i) => (
          <button
            key={n}
            aria-label={`Frame ${i + 1}. ${frames[n][0]}`}
            aria-pressed={index === i}
            onClick={() => select(i)}
          >
            <Image
              fill
              sizes="160px"
              src={`/images/travel/pangi-lahaul-2026/0${n + 1}.jpg`}
              alt=""
              style={{ objectFit: "cover" }}
            />
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <b>0{index + 1} / 04</b>　{frames[order[index]][1]}
      </div>
    </section>
  );
}

export function AtlasLens({
  places,
  paths,
  center,
}: {
  places: TravelDestination[];
  paths: string[];
  center: { lat: number; lng: number };
}) {
  const [chosen, setChosen] = useState(
    places.find((p) => p.label === "Manali") ?? places[0],
  );
  if (!chosen) return null;
  const point = projectDestination(chosen, center);
  return (
    <section className={css.panel} aria-label="Explore the atlas records">
      <label>
        Inspect a pin
        <select
          value={chosen.id}
          onChange={(e) =>
            setChosen(places.find((p) => p.id === e.target.value) ?? chosen)
          }
        >
          {places.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label} ({p.stories.length})
            </option>
          ))}
        </select>
      </label>
      <div className={css.atlas}>
        <svg viewBox="100 100 400 400" aria-hidden="true">
          <circle cx="300" cy="300" r="190" fill="#102b31" stroke="#588686" />
          {paths.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i ? "#51757b" : "#87b5ab"}
              strokeWidth=".85"
            />
          ))}
          {places.map((p) => {
            const pos = projectDestination(p, center);
            return (
              pos.visible && (
                <circle key={p.id} cx={pos.x} cy={pos.y} r="2" fill="#aadadc" />
              )
            );
          })}
          {point.visible && (
            <g transform={`translate(${point.x} ${point.y})`} key={chosen.id}>
              <circle
                r="11"
                stroke="#c4ff48"
                fill="none"
                className={css.pulse}
              />
              <circle r="4" fill="#c4ff48" />
            </g>
          )}
        </svg>
        <div aria-live="polite">
          <b>{chosen.id}</b>
          <div>
            {chosen.label} · {chosen.stories.length}{" "}
            {chosen.stories.length === 1 ? "story" : "stories"}
          </div>
          {chosen.visits?.map((v) => (
            <a key={v.href} href={v.href}>
              {v.title} ↗
            </a>
          ))}
          {!chosen.stories.length && <div>No published story yet.</div>}
          {!point.visible && <div>Outside this hemisphere.</div>}
        </div>
      </div>
      <small>
        Geography from{" "}
        <a href="https://surveyofindia.gov.in/">
          Survey of India, Government of India
        </a>{" "}
        · <a href="https://www.naturalearthdata.com/">Natural Earth</a> ·
        simplified boundaries
      </small>
    </section>
  );
}

const gallery = [
  ["01", "Temple"],
  ["02", "Meadow"],
  ["03", "Village"],
  ["04", "Lake"],
  ["05", "Slopes"],
];

export function OfflineLab() {
  const [online, setOnline] = useState(false);
  const [saved, setSaved] = useState(["01", "04"]);
  return (
    <section className={css.panel} aria-label="Simulated offline gallery">
      <div className={css.controls}>
        {["Offline", "Online"].map((label, i) => (
          <button
            key={label}
            onClick={() => setOnline(Boolean(i))}
            aria-pressed={online === Boolean(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <small>
        Simulation · Select any frame to add or remove its local copy.
      </small>
      <div className={css.gallery}>
        {gallery.map(([id, label]) => {
          const local = saved.includes(id);
          return (
            <button
              key={id}
              aria-pressed={local}
              onClick={() =>
                setSaved(local ? saved.filter((k) => k !== id) : [...saved, id])
              }
            >
              <span>
                {online || local ? (
                  <Image
                    fill
                    sizes="220px"
                    alt=""
                    src={`/images/travel/madhmaheshwar/${id}.jpg`}
                    style={{ objectFit: "cover" }}
                  />
                ) : (
                  "-"
                )}
              </span>
              {label}
              <small>{local ? "Saved" : online ? "Remote" : "Missing"}</small>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        <b>{online ? 5 : saved.length} / 5 visible</b> · {saved.length} saved in
        this example
      </div>
    </section>
  );
}
