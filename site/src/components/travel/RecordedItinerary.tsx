"use client";
import { useEffect, useState } from "react";
import s from "@/app/labs/practice.module.css";
import { MapPin, Flag } from "lucide-react";
import { recordedFact } from "@/lib/travel/story-presentation";
export function RecordedItinerary({ route }: { route?: string }) {
  const recorded = recordedFact(route);
  const stops = recorded?.split(/\s*(?:→|->)\s*/).filter(Boolean) ?? [];
  const [at, go] = useState(0),
    [playing, play] = useState(false);
  const last = stops.length - 1;
  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      go(at + 1);
      if (at + 1 >= last) play(false);
    }, 2200);
    return () => clearTimeout(t);
  }, [at, playing, last]);
  function step(i: number) {
    play(false);
    go(i);
  }
  if (stops.length < 2) return null;
  return (
    <section
      className={"recorded-itinerary " + s.panel}
      data-practice="route"
      aria-label="Documented itinerary"
    >
      <p className="atlas-meta">From the journal / Recorded stops</p>
      <div className={s.controls}>
        <button
          onClick={() => {
            if (at === last) go(0);
            play(!playing);
          }}
        >
          {playing
            ? "Pause route"
            : at === last
              ? "Replay route"
              : "Play route"}
        </button>
        <button disabled={!at} onClick={() => step(at - 1)}>
          Previous stop
        </button>
        <button disabled={at === last} onClick={() => step(at + 1)}>
          Next stop
        </button>
      </div>
      <p role="status">
        {at + 1} / {stops.length} · {stops[at]}
      </p>
      <div className="my-6 mx-2 h-px bg-current relative">
        <span
          className="absolute top-0 size-4 rounded-full -translate-1/2 bg-lime motion-safe:transition-[left] motion-safe:duration-700"
          style={{ left: (at / last) * 100 + "%" }}
        />
      </div>
      <ol>
        {stops.map((stop, index) => (
          <li key={`${index}-${stop}`}>
            <button aria-pressed={at === index} onClick={() => step(index)}>
              {index === stops.length - 1 ? (
                <Flag size={18} aria-hidden="true" />
              ) : (
                <MapPin size={18} aria-hidden="true" />
              )}
              <span>{stop}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="text-xs text-[var(--text-muted)] mt-5">
        Sequence from the authored route notes. Spacing does not represent
        distance or elevation.
      </p>
    </section>
  );
}
