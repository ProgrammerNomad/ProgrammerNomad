import { test, expect } from "@playwright/test";
import { extraTools } from "../src/lib/extra-tools";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("nomad-expedition-v2", "seen"),
  );
  await page.route("https://plausible.io/**", (r) => r.abort());
});
for (const { slug, guide } of extraTools)
  test("field lab " + slug, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto("/tools/" + slug);
    const panel = page.locator("[data-tool]"),
      result = panel.getByRole("status");
    await expect(panel.locator("fieldset")).toBeEnabled();
    const fill = (x: string) =>
      panel.locator("input[type=number]").first().fill(x);
    const choose = (x: string) =>
      panel.locator("select").first().selectOption(x);
    const click = (name: string) =>
      panel.getByRole("button", { name, exact: true }).click();
    const has = (text: string) => expect(result).toContainText(text);
    switch (slug) {
      case "json-diff":
        await panel.getByLabel("Revised JSON").fill('{"city":"Leh","km":45}');
        await has("Identical");
        break;
      case "json-to-csv":
        await panel.getByLabel("JSON array").fill('[{"k":"x,y"}]');
        await has('"x,y"');
        break;
      case "markdown-table":
        await panel.getByLabel("Header · 1").fill("Town");
        await has("Town");
        break;
      case "cron-visualizer":
        await panel.getByLabel("Cron expression").fill("0 1 * * *");
        await has("42 runs");
        break;
      case "css-grid-playground":
        await panel.getByRole("slider").first().press("ArrowRight");
        await has("repeat(4");
        break;
      case "flexbox-playground":
        await choose("column");
        await has("column");
        break;
      case "event-loop":
        await click("Run all");
        await has("start → end → promise → timer");
        break;
      case "sql-joins":
        await choose("FULL");
        await has("3 rows");
        break;
      case "merge-conflict":
        await click("Both");
        await click("Stage resolution");
        await has("Staged");
        break;
      case "http-status":
        await choose("429 Too Many Requests");
        await has("Retry-After");
        break;
      case "battery-benchmark":
        await click("Save run");
        await has("1 saved");
        break;
      case "offline-score":
        await panel.getByRole("checkbox").first().check();
        await has("25/100");
        break;
      case "ride-split":
        await fill("300");
        await has("Total ₹600");
        break;
      case "road-stops":
        await fill("200");
        await has("1 break ·");
        break;
      case "petrol-vs-electric":
        await fill("100");
        await has("Petrol ₹500");
        break;
      case "remote-data":
        await fill("1");
        await has("1.410");
        break;
      case "photo-storage":
        await fill("1");
        await has("24.6 GB");
        break;
      case "workation-month":
        await fill("1");
        await has("₹20270");
        break;
      case "world-meeting":
        await choose("Asia/Tokyo");
        await has("22:00");
        break;
      case "luggage-balance":
        await fill("5");
        await has("Balanced");
        break;
      default:
        throw Error(slug);
    }
    await expect(
      page.locator('main a[href="/writing/' + guide + '"]').first(),
    ).toBeVisible();
    const download = page.waitForEvent("download");
    await click("Download ↓");
    expect(await (await download).failure()).toBeNull();
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.evaluate(
        (w) =>
          (document.documentElement.dataset.theme =
            w === 390 || w === 1440 ? "light" : "dark"),
        width,
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
    expect(errors).toEqual([]);
  });
test("path progress survives reload", async ({ page }) => {
  await page.goto("/paths/offline-development");
  const box = page.locator("[data-learning]");
  await box.getByRole("checkbox").first().check();
  await page.reload();
  await expect(box.getByRole("checkbox").first()).toBeChecked();
  await box.getByText("Clear progress").click();
  await expect(box.getByRole("checkbox").first()).not.toBeChecked();
});
test("journey hands off a distance", async ({ page }) => {
  await page.goto("/field-notes/leh-diskit-2025");
  await page.getByText("Plan a work stop", { exact: false }).click();
  await page.getByRole("link", { name: "Plan stops", exact: true }).click();
  await expect(page.getByLabel("Distance (km)")).toHaveValue("112");
});
