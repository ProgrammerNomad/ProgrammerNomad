"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./ExpeditionIntro.module.css";

const sessionKey = "nomad-expedition-v2";

export function ExpeditionIntro() {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const panel = dialog.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (
      !panel ||
      !panel.showModal ||
      reduced.matches ||
      !document.documentElement.dataset.expedition
    )
      return;
    panel.showModal();
    const start = performance.now();
    const badge = panel.querySelector("img")!;
    const close = () => {
      delete document.documentElement.dataset.expedition;
      panel.close();
      try {
        sessionStorage.setItem(sessionKey, "seen");
      } catch {
        /* optional */
      }
    };
    const reveal = () => {
      if (!panel.open) return;
      const globe = document
        .querySelector('[data-testid="atlas-poster"]')
        ?.getBoundingClientRect();
      if (globe && globe.top + globe.height / 2 < innerHeight) {
        panel.style.setProperty("--x", globe.left + globe.width / 2 + "px");
        panel.style.setProperty("--y", globe.top + globe.height / 2 + "px");
      }
      panel.dataset.exit = "true";
    };
    let timer: number;
    let disposed = false;
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === "complete") resolve();
      else window.addEventListener("load", () => resolve(), { once: true });
    });
    Promise.all([loaded, document.fonts.ready, badge.decode()])
      .then(() => {
        if (!disposed)
          timer = window.setTimeout(
            reveal,
            Math.max(0, 1850 - (performance.now() - start)),
          );
      })
      .catch(() => {
        if (!disposed) close();
      });
    const fallback = window.setTimeout(close, 4200);
    reduced.addEventListener("change", close);
    panel.addEventListener("cancel", close);
    panel.addEventListener("animationend", finish);
    const skip = panel.querySelector("button")!;
    skip.addEventListener("click", close);
    function finish(event: AnimationEvent) {
      if (event.target === panel && panel?.dataset.exit) close();
    }
    return () => {
      disposed = true;
      clearTimeout(timer);
      clearTimeout(fallback);
      reduced.removeEventListener("change", close);
      panel.removeEventListener("cancel", close);
      panel.removeEventListener("animationend", finish);
      skip.removeEventListener("click", close);
      panel.close();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className={styles.intro}
      aria-label="Nomad Programmer introduction"
    >
      <div className={styles.dial} aria-hidden="true">
        <Image
          src="/expedition.svg"
          alt=""
          width={400}
          height={416}
          unoptimized
          loading="eager"
        />
      </div>
      <button type="button">Skip intro ↗</button>
    </dialog>
  );
}
