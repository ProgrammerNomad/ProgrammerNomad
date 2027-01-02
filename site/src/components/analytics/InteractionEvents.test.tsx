import React from "react";
import { it, expect, vi } from "vitest";
import { render, fireEvent, waitFor } from "@testing-library/react";
import { InteractionEvents } from "./InteractionEvents";

it("sends fixed event labels only and counts a passing lab once", async () => {
  const send = vi.fn();
  vi.stubGlobal("plausible", send);
  const view = render(
    <>
      <InteractionEvents />
      <section data-tool="check">
        <input type="checkbox" value="private" />
        <textarea defaultValue="private" />
      </section>
      <div data-lab="test" data-practice="exercise">
        <span data-state="pass" />
        <button>Review</button>
      </div>
    </>,
  );
  try {
    fireEvent.change(view.getByRole("textbox"), {
      target: { value: "another private value" },
    });
    fireEvent.click(view.getByRole("checkbox"));
    fireEvent.click(view.getByRole("button"));
    fireEvent.click(view.getByRole("button"));
    await waitFor(() => expect(send).toHaveBeenCalledWith("Lab Steps Passed"));
    expect(
      send.mock.calls.filter(([event]) => event === "Practice Interaction"),
    ).toHaveLength(1);
    expect(
      send.mock.calls.filter(([label]) => label === "Lab Steps Passed"),
    ).toHaveLength(1);
    expect(send).toHaveBeenCalledWith("Checklist Complete");
    expect(JSON.stringify(send.mock.calls)).not.toContain("private");
  } finally {
    view.unmount();
    vi.unstubAllGlobals();
  }
});

it("counts readiness once only when all eight checks pass", async () => {
  const send = vi.fn();
  vi.stubGlobal("plausible", send);
  const view = render(
    <>
      <InteractionEvents />
      <section data-tool="trip-lab">
        <fieldset data-ready="false">
          <input type="checkbox" />
          <input type="number" />
        </fieldset>
      </section>
    </>,
  );
  try {
    fireEvent.click(view.getByRole("checkbox"));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    expect(send).not.toHaveBeenCalledWith("Checklist Complete");
    expect(send).not.toHaveBeenCalledWith("Trip Lab Ready");
    view.getByRole("group").setAttribute("data-ready", "true");
    for (const value of ["50", "60"])
      fireEvent.change(view.getByRole("spinbutton"), { target: { value } });
    await waitFor(() => expect(send).toHaveBeenCalledWith("Trip Lab Ready"));
    expect(
      send.mock.calls.filter(([label]) => label === "Trip Lab Ready"),
    ).toHaveLength(1);
  } finally {
    view.unmount();
    vi.unstubAllGlobals();
  }
});

it("counts an AI referrer and one article interaction without input values", () => {
  const send = vi.fn();
  vi.stubGlobal("plausible", send);
  const ref = vi
    .spyOn(document, "referrer", "get")
    .mockReturnValue("https://chatgpt.com/?q=private");
  const view = render(
    <>
      <InteractionEvents />
      <div data-run="train">
        <button>Private task</button>
      </div>
    </>,
  );
  try {
    fireEvent.click(view.getByText("Private task"));
    fireEvent.click(view.getByText("Private task"));
    expect(send.mock.calls).toEqual([
      ["AI Referral"],
      ["Article Example Changed"],
    ]);
  } finally {
    view.unmount();
    ref.mockRestore();
    vi.unstubAllGlobals();
  }
});
