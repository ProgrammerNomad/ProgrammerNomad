"use client";
import { useEffect } from "react";
export function InteractionEvents() {
  useEffect(() => {
    const send = (event: string) =>
      (window as Window & { plausible?: (event: string) => void }).plausible?.(
        event,
      );
    const completed = new WeakSet<Element>();
    function record(e: Event) {
      if (!(e.target instanceof Element)) return;
      const a = e.target.closest("a");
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
