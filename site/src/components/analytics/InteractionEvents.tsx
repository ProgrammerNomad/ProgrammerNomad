"use client";
import { useEffect } from "react";
export function InteractionEvents() {
  useEffect(() => {
    type Tracker = ((name: string) => void) & { q?: string[][] };
    const analytics = window as Window & { plausible?: Tracker };
    // Queue early events until the configured analytics script has loaded.
    const queue: Tracker = (...args) => {
      if ((queue.q?.length ?? 0) < 50) (queue.q ??= []).push(args);
    };
    analytics.plausible ??= queue;
    const send = (event: string) => analytics.plausible?.(event);
    if (
      /^(chatgpt\.com|www\.perplexity\.ai|perplexity\.ai|gemini\.google\.com|claude\.ai)$/.test(
        document.referrer ? new URL(document.referrer).hostname : "",
      )
    )
      send("AI Referral");
    const started = new WeakSet<Element>();
    const completed = new WeakSet<Element>();
    function record(e: Event) {
      if (!(e.target instanceof Element)) return;
      const practice = e.target.closest("[data-practice]");
      if (
        practice &&
        !started.has(practice) &&
        ((e.type === "click" && e.target.closest("button")) ||
          e.type === "change")
      ) {
        started.add(practice);
        send("Practice Interaction");
      }
      const a = e.target.closest("a");
      const example = e.target.closest("[data-run]");
      if (
        example &&
        !completed.has(example) &&
        ((e.type === "click" && e.target.closest("button")) ||
          e.type === "change")
      ) {
        completed.add(example);
        send("Article Example Changed");
      }
      if (
        e.type === "click" &&
        a?.pathname.startsWith("/paths/") &&
        location.pathname === "/paths"
      )
        send("Learning Path Opened");
      if (e.type === "change" && e.target.closest("[data-learning]")) {
        const panel = e.target.closest("[data-learning]")!;
        send("Learning Step");
        if (
          !panel.querySelector("input:not(:checked)") &&
          !completed.has(panel)
        ) {
          completed.add(panel);
          send("Learning Path Complete");
        }
      }
      if (
        e.type === "click" &&
        a?.pathname.startsWith("/tools/") &&
        a.closest("[data-tool]") == null
      )
        send("Tool Open Requested");
      if (
        e.type === "click" &&
        e.target.closest(".video-player button[aria-label]")
      )
        send("Film Play Requested");
      if (e.type === "click" && e.target.closest("[data-share-scenario]"))
        send("Trip Link Requested");
      if (e.type === "click" && e.target.closest("[data-print-plan]"))
        send("Trip Print Requested");
      if (
        e.type === "click" &&
        a?.pathname.startsWith("/tools/") &&
        /^\/(writing|field-notes|paths)\//.test(location.pathname)
      )
        send("Guide to Tool");
      if (
        e.type === "click" &&
        e.target.closest("[data-export]") &&
        !e.target.closest("[data-tool]")?.querySelector("[data-invalid=true]")
      ) {
        send("Tool Export");
        if (e.target.closest('[data-tool="trip-lab"]'))
          send("Trip Plan Export");
      } else if (
        e.type === "click" &&
        (a?.hasAttribute("download") || a?.pathname.startsWith("/examples/"))
      )
        send("Checklist Download");
      else if (e.type === "click" && a?.hostname === "github.com")
        send("Repository Click");
      else if (
        ((e.type === "click" && e.target.closest("button")) ||
          e.type === "change") &&
        e.target.closest("[data-lab]")
      ) {
        const lab = e.target.closest("[data-lab]")!;
        send("Lab Interaction");
        requestAnimationFrame(() => {
          if (
            !completed.has(lab) &&
            lab.querySelector('[data-state="pass"],[data-status="ok"]') &&
            !lab.querySelector(
              '[data-state]:not([data-state="pass"]),[data-status]:not([data-status="ok"])',
            )
          ) {
            completed.add(lab);
            send("Lab Steps Passed");
          }
        });
      } else if (
        (e.type === "change" ||
          (e.type === "click" &&
            e.target.closest("button") &&
            !e.target.closest("[data-export]"))) &&
        e.target.closest("[data-tool]")
      ) {
        send("Tool Interaction");
        const checks = e.target.closest("[data-tool]")!;
        if (checks.getAttribute("data-tool") === "trip-lab") {
          requestAnimationFrame(() => {
            const plan = checks.querySelector('[data-ready="true"]');
            if (plan && !completed.has(plan)) {
              completed.add(plan);
              send("Trip Lab Ready");
            }
          });
        } else if (
          e.target.matches('input[type="checkbox"]') &&
          !checks.querySelector('input[type="checkbox"]:not(:checked)')
        )
          send("Checklist Complete");
      }
    }
    document.addEventListener("click", record);
    document.addEventListener("change", record);
    return () => {
      document.removeEventListener("click", record);
      document.removeEventListener("change", record);
    };
  }, []);
  return null;
}
