"use client";
import { useState } from "react";
import Link from "next/link";
import css from "@/app/tools/tools.module.css";
const legs: Record<string, [string, number]> = {
  "leh-diskit-2025": ["Leh to Diskit", 112],
  "leh-keylong-2021": ["Jispa to Leh via Sarchu", 334],
  "dharkundi-purwa-2026": ["Rewa to Dharkundi Ashram", 64],
  "gangotri-harsil-circuit": ["Harsil to Gangotri", 25],
};
export function FieldPlan({ slug, place }: { slug: string; place: string }) {
  const leg = legs[slug];
  const [km, dist] = useState(leg ? String(leg[1]) : ""),
    [days, stay] = useState("2"),
    [rate, night] = useState(""),
    [speed, net] = useState(""),
    [power, plug] = useState(false),
    [ride, bike] = useState(false);
  const valid =
    [km, rate, speed, days].every((v) => +v >= 0 && +v < 1e7) &&
    Number.isInteger(+days) &&
    +days > 0;
  return (
    <details className={css.shell} style={{ paddingBlock: "1.5rem" }}>
      <summary className="cursor-pointer text-lime">
        Plan a work stop near {place} ↗
      </summary>
      <section className={css.panel}>
        <p>
          {leg
            ? leg[0] +
              " · " +
              leg[1] +
              " km one way from the estimate in this journal. "
            : ""}
          Enter your own readings. Prices and signal quality are not live.
          Changes stay here until you leave.
        </p>
        <div className={css.fields}>
          {[
            ["One-way km", km, dist],
            ["Nights", days, stay],
            ["Room per night (INR)", rate, night],
            ["Tested download (Mbps)", speed, net],
          ].map(([k, v, fn]) => (
            <label key={String(k)}>
              {String(k)}
              <input
                type="number"
                min={0}
                value={String(v)}
                onChange={(e) => {
                  if (typeof fn === "function") fn(e.target.value);
                }}
              />
            </label>
          ))}
        </div>
        <label>
          <input
            type="checkbox"
            checked={power}
            onChange={(e) => plug(e.target.checked)}
          />{" "}
          Charging confirmed
        </label>
        <label>
          <input
            type="checkbox"
            checked={ride}
            onChange={(e) => bike(e.target.checked)}
          />{" "}
          Motorcycle access confirmed
        </label>
        <p role="status">
          {valid
            ? [
                km ? +km * 2 + " km out and back" : "Distance unknown",
                rate ? "₹" + +days * +rate + " for rooms" : "Price unknown",
                speed ? speed + " Mbps measured" : "Test the network",
                power ? "Charging checked" : "Check sockets",
                ride ? "Access checked" : "Check vehicle access",
              ].join(" · ")
            : "Check the values and use whole nights."}
        </p>
        <div className={css.actions}>
          <Link href="/tools/trip-lab">Trip Lab</Link>
          <Link
            href={
              "/tools/road-stops" + (valid && +km ? "#km=" + Number(km) : "")
            }
          >
            Plan stops
          </Link>
          <Link href="/tools/internet-speed-calculator">Check bandwidth</Link>
          <Link href="/tools/nomad-destination-comparator">Compare stays</Link>
        </div>
      </section>
    </details>
  );
}
