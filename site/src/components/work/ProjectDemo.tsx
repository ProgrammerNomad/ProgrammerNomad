"use client";
import Image from "next/image";
import { useState } from "react";
import s from "@/app/labs/practice.module.css";
const screens = [
  ["Homepage", "homepage"],
  ["Night theme", "homepage-dark"],
  ["Blog", "blog"],
];
function Formatter() {
  const sample = '{"labels":[],"stop":{"id":"004","caption":"{hill}"}}';
  const [raw, change] = useState(sample),
    [space, setSpace] = useState(2);
  let output: string;
  try {
    output = JSON.stringify(JSON.parse(raw), null, space);
  } catch {
    output = "Invalid JSON. Check quotes, commas and brackets.";
  }
  return (
    <section className={s.panel} data-practice="formatter">
      <h2 className="font-display text-2xl">Format a sample response</h2>
      <p className="my-3">
        Browser demo using JSON.parse. Use sample data only. Large numeric IDs
        can lose precision, so keep them in quotes.
      </p>
      <label>
        JSON input
        <textarea
          className="w-full block font-mono border rounded p-3 my-3"
          rows={4}
          maxLength={10000}
          value={raw}
          onChange={(e) => change(e.target.value)}
        />
      </label>
      <div className={s.controls}>
        {[0, 2, 4].map((n) => (
          <button
            key={n}
            aria-pressed={space === n}
            onClick={() => setSpace(n)}
          >
            {n ? n + " spaces" : "Compact"}
          </button>
        ))}
        <button onClick={() => change(sample)}>Restore sample</button>
      </div>
      <pre role="status" key={space}>
        {output}
      </pre>
    </section>
  );
}
export function ProjectDemo({ slug }: { slug: string }) {
  const [index, select] = useState(0),
    [pin, setPin] = useState("110001");
  if (slug === "json-auto-formatter") return <Formatter />;
  const shipping = slug === "shiprocket-woo-shipping";
  if (!shipping && slug !== "laracorekit") return null;
  const name = shipping ? "2" : screens[index][1];
  const source = shipping
    ? "shiprocket-woo-shipping/assets/screenshot-2.png"
    : "docs/images/screenshots/" + name + ".png";
  return (
    <section data-practice="project" className={s.panel}>
      <h2 className="font-display text-2xl">
        {shipping ? "Check a sample delivery area" : "Explore the starter site"}
      </h2>
      {!shipping && (
        <div className={s.controls}>
          {screens.map(([label], i) => (
            <button
              key={label}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <figure className={s.shot} key={name}>
        <Image
          key={name}
          src={"/project-images/" + name + ".png"}
          unoptimized
          width={1200}
          height={800}
          className="w-full h-auto my-5 "
          alt={
            shipping
              ? "Product detail with the plugin delivery check"
              : screens[index][0] + " from LaraCoreKit"
          }
        />
        <figcaption>
          <a
            className="text-lime"
            href={
              "https://github.com/ProgrammerNomad/" +
              (shipping ? slug : "LaraCoreKit") +
              "/blob/HEAD/" +
              source
            }
          >
            Original project screenshot ↗
          </a>
        </figcaption>
      </figure>
      {shipping ? (
        <>
          <p className="my-4">
            Local demo with one sample zone. Try 110001 and 400001. No carrier
            request or live delivery estimate.
          </p>
          <label>
            Sample PIN code{" "}
            <input
              className="border rounded p-2 max-w-full"
              inputMode="numeric"
              value={pin}
              maxLength={6}
              onChange={(e) => setPin(e.target.value)}
            />
          </label>
          <pre role="status" key={pin.length === 6 ? pin : "typing"}>
            {!/^[1-9]\d{5}$/.test(pin)
              ? "Enter a six-digit PIN starting with 1 to 9."
              : pin === "110001"
                ? "Sample zone matched."
                : "Outside this sample zone."}
          </pre>
        </>
      ) : (
        <p className="mt-4" aria-live="polite">
          {
            [
              "Start with the public homepage. Change the theme to compare contrast across sections.",
              "Compare the same homepage in dark mode. Check whether the main action still stands out.",
              "Switch back to the homepage to compare the layout with the post index.",
            ][index]
          }
        </p>
      )}
    </section>
  );
}
