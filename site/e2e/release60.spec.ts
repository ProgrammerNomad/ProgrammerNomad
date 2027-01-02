import { test, expect } from "@playwright/test";
test("offline rehearsal and recovery", async ({ page }) => {
  await page.goto("/labs/offline-workspace");
  const panel = page.locator("[data-practice]");
  const click = (name: string) =>
    panel.getByRole("button", { name, exact: true }).click();
  await click("Disconnect");
  await click("Run offline test");
  await expect(panel).toContainText("Missing packages and fares.json");
  for (const label of [
    "Reconnect",
    "Cache packages",
    "Save fixture",
    "Disconnect",
    "Run offline test",
    "Commit offline",
    "Reconnect",
    "Sync changes",
  ])
    await click(label);
  await expect(panel).toContainText("One simulated change synced");
});
test("move luggage and leave an item", async ({ page }) => {
  await page.goto("/labs/motorcycle-packing");
  await page.getByLabel(/Laptop ·/).selectOption("1");
  await expect(page.locator("[data-practice]")).toContainText(
    "Side difference 560 g",
  );
  await page.getByLabel(/Camera ·/).selectOption("3");
  await expect(page.locator("[data-practice]")).toContainText("Packed 3495 g");
});
test("predict results and inspect benchmark", async ({ page }) => {
  await page.goto("/labs/javascript-interview");
  const panel = page.locator("[data-practice]");
  for (const [i, name] of [
    "A C B",
    "2,4,6",
    "5 6",
    "0 7",
    "9 true",
    "2",
  ].entries()) {
    await panel.getByRole("button", { name, exact: true }).click();
    await panel
      .getByRole("button", { name: i === 5 ? "Show score" : "Next question" })
      .click();
  }
  await expect(panel).toContainText("6 of 6 correct");
  await page.goto("/research");
  await panel.getByText("10000 records").click();
  await expect(panel).toContainText("3990800");
});
test("documented itinerary and bilingual chapters", async ({ page }) => {
  await page.goto("/field-notes/pangi-lahaul-2026");
  const route = page.getByLabel("Documented itinerary");
  await route.getByText("Play route").click();
  await expect(route.getByRole("status")).toContainText("2 / 4");
  await route.getByText("Pause route").click();
  await route.getByRole("button", { name: "Lahaul" }).click();
  await expect(route.getByRole("status")).toContainText("4 / 4");
  await page.goto("/videos/VZnuoGkIyEA");
  await expect(
    page.getByText("अंगाकर रोटी और चोखा", { exact: false }),
  ).toBeVisible();
});
test("published project screenshots and local sample", async ({
  page,
  request,
}) => {
  expect((await request.get("/project-images/other.png")).status()).toBe(404);
  for (const slug of ["laracorekit", "shiprocket-woo-shipping"]) {
    await page.goto("/work/" + slug);
    const panel = page.locator('[data-practice="project"]');
    if (slug === "laracorekit") await panel.getByText("Night theme").click();
    else {
      await panel.getByLabel("Sample PIN code").fill("400001");
      await expect(panel).toContainText("Outside this sample zone");
    }
    await panel.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        panel
          .locator("img")
          .evaluate((el: HTMLImageElement) => el.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
});
for (const width of [320, 390, 768, 1440])
  test("labs fit " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const slug of [
      "offline-workspace",
      "javascript-interview",
      "motorcycle-packing",
    ]) {
      await page.goto("/labs/" + slug);
      for (const theme of ["dark", "light"]) {
        await page.evaluate(async (t) => {
          document.documentElement.dataset.theme = t;
          await document.fonts.ready;
          await new Promise<void>((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => r())),
          );
        }, theme);
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          slug,
        ).toBeLessThanOrEqual(width);
      }
    }
  });

test("live JSON sample preserves identifiers and handles invalid input", async ({
  page,
}) => {
  await page.goto("/work/json-auto-formatter");
  const panel = page.locator('[data-practice="formatter"]');
  await panel.getByText("4 spaces").click();
  await expect(panel.getByRole("status")).toContainText('"004"');
  await panel.getByLabel("JSON input").fill("{");
  await expect(panel.getByRole("status")).toContainText("Invalid JSON");
});
test("journal keeps a readable background in day mode", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("nomad-programmer-theme", "light"),
  );
  await page.goto("/field-notes/pangi-lahaul-2026");
  await expect(page.locator(".travel-story")).toHaveCSS(
    "background-image",
    "none",
  );
});
