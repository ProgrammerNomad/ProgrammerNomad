import { test, expect } from "@playwright/test";
import { tools } from "../src/lib/tools";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("nomad-expedition-v2", "seen"),
  );
});
for (const t of tools.slice(31, 41)) {
  test("studio " + t.slug, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width: 320, height: 820 });
    await page.goto("/tools/" + t.slug);
    const box = page.locator("[data-tool]"),
      result = box.getByRole("status");
    const click = (name: string) =>
      box.getByRole("button", { name, exact: true }).click();
    const has = (text: string) => expect(result).toContainText(text);
    await expect(result).toBeVisible();
    switch (t.slug) {
      case "offline-development-simulator":
        await click("Disconnect");
        await click("Test and commit");
        await has("Missing");
        await click("Reconnect");
        await click("Cache dependencies");
        await click("Disconnect");
        await click("Test and commit");
        await has("1 pending");
        break;
      case "packing-optimizer":
        await box.getByLabel("Limit (g)").fill("2000");
        await has("exceed");
        await box.getByLabel("Limit (g)").fill("2300");
        await has("Charger");
        break;
      case "api-response-visualizer":
        await box.getByRole("combobox").selectOption("429");
        await has("Retry-After");
        break;
      case "git-branch-visualizer":
        await click("Commit");
        await click("Switch to main");
        await click("Commit");
        await click("Merge feature");
        await has("c3 main ← c2 + c1");
        break;
      case "sql-playground":
        await expect(box.getByRole("table")).toContainText("Kullu");
        await box.getByRole("textbox").fill("DELETE FROM legs");
        await has("one SELECT");
        await box.getByRole("textbox").fill("SELECT SUM(km) FROM legs");
        await expect(box.getByRole("table")).toContainText("77");
        break;
      case "regex-playground":
        await has("2 matches");
        await box.getByLabel("Pattern").fill("[");
        await has("Invalid");
        await box.getByLabel("Pattern").fill("Kullu");
        await has("1 match");
        break;
      case "json-tree-explorer":
        await box.locator("summary").filter({ hasText: "stops" }).click();
        await box.locator("summary").nth(2).click();
        await expect(
          box.getByText('city = "Leh"', { exact: true }),
        ).toBeVisible();
        break;
      case "internet-speed-calculator":
        await box.getByLabel("Calls").fill("0");
        await has("4.80");
        break;
      case "motorcycle-fuel-range":
        await box.getByLabel("Distance (km)").fill("600");
        await has("stops: 1");
        break;
      case "nomad-destination-comparator":
        await box.getByLabel("Place A").fill("Kullu");
        await has("Kullu");
        break;
    }
    await expect(box.locator("[data-invalid=true]")).toHaveCount(0);
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBeTruthy();
    }
    expect(errors).toEqual([]);
  });
}
test("trip sharing retains estimates only", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-write", "clipboard-read"]);
  await page.goto("/tools/trip-lab");
  const box = page.locator("[data-tool]");
  await box.getByRole("button", { name: "Camping" }).click();
  for (const el of await box.getByRole("checkbox").all()) await el.check();
  await expect(box.locator("fieldset")).toHaveAttribute("data-ready", "false");
  await box.getByLabel("Battery (Wh)").fill("80");
  await box.getByLabel("Packed (kg)").fill("5");
  await expect(box.locator("fieldset")).toHaveAttribute("data-ready", "true");
  await box.getByText("Copy scenario link").click();
  await expect(box).toContainText("Link copied");
  const url = await page.evaluate(() => navigator.clipboard.readText());
  await page.goto("/tools");
  await page.goto(url);
  await expect(box.getByLabel("Battery (Wh)")).toHaveValue("80");
  await expect(box.getByRole("checkbox").first()).not.toBeChecked();
});
