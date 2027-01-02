import { test, expect } from "@playwright/test";
import { tools } from "../src/lib/tools";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("nomad-expedition-v2", "seen"),
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
});
const inputs = [
  ["checkbox", "check", "17% checked"],
  ["input", "2", "2 GB"],
  ["input", "10000", "29.6 Wh"],
  ["input", "45", "32 minutes"],
  ["textarea", "{}", "v2 or v3"],
  ["select", "unauthorized", "Unlock"],
  ["input", "2027-01-16", "UTC /"],
  ["select", "Flutter", "flutter doctor"],
  ["input", "10", "Equal costs"],
  ["input", "300", "10 L"],
  ["textarea", "name,value\nA,004", '"004"'],
  ["textarea", '{"id":1}', '"id": number'],
  ["select", "Daily", "15 8 * * *"],
  ["input", "0", "1970-01-01"],
  ["textarea", "select city from roads", "FROM"],
  ["textarea", "# Manali\n\n![alt](https://example.com/test.jpg)", "Manali"],
  ["input", "atlas:1", "atlas:1"],
  ["select", "Python", ".venv/"],
  ["textarea", "id,name\n1,A", "0 issues"],
  ["input", "2", "2000 seconds"],
  ["input", "5", "over budget"],
];
for (const [i, t] of tools.slice(10,31).entries()) {
  test(t.slug, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width: 320, height: 900 });
    await page.goto("/tools/" + t.slug);
    const panel = page.locator("[data-tool]"),
      status = panel.getByRole("status");
    await expect(status).toBeVisible();
    const [selector, value, expected] = inputs[i];
    const input = panel
      .locator(selector === "checkbox" ? "input[type=checkbox]" : selector)
      .first();
    if (selector === "checkbox") await input.check();
    else if (selector === "select") await input.selectOption(value);
    else await input.fill(value);
    await expect(status).toContainText(expected);
    if (t.slug === "markdown-preview")
      await expect(status.locator("img")).toHaveCount(0);
    if (t.slug === "meeting-overlap-finder") {
      await panel.getByRole("combobox").nth(2).selectOption("America/New_York");
      await expect(status).toContainText("0 shared");
    }
    if (t.slug === "trip-lab") {
      const download = page.waitForEvent("download");
      await panel.getByText("Download ↓").click();
      const file = await download;
      expect(file.suggestedFilename()).toBe("trip-lab.txt");
      const content = await (await file.createReadStream()).toArray();
      expect(Buffer.concat(content).toString()).toContain("Trip days = 5");
    }
    expect(
      await page.evaluate(
        () =>
          document.documentElement.scrollWidth <=
          document.documentElement.clientWidth,
      ),
    ).toBe(true);
    expect(errors).toEqual([]);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      "https://www.nomadprogrammer.in/tools/" + t.slug,
    );
  });
}
test("tool directory exposes every tool once", async ({ page }) => {
  await page.goto("/tools");
  for (const tool of tools)
    await expect(
      page.locator('main a[href="/tools/' + tool.slug + '"]'),
    ).toHaveCount(1);
});

test("corrected station and numeric calculator links", async ({ page }) => {
  await page.goto("/tools/railway-station-finder");
  const panel = page.locator("[data-tool]");
  await expect(panel.getByRole("status")).toHaveText("1 match");
  await panel.getByRole("searchbox").fill("SINA");
  await expect(panel).toContainText("Srinagar, Jammu and Kashmir");
  await page.goto("/tools/laptop-battery-calculator#v=40&v=10&v=25");
  await expect(panel.getByRole("status")).toContainText("3.00 hours");
});
test("Trip Lab updates its score with connectivity and completed tasks", async ({
  page,
}) => {
  await page.goto("/tools/trip-lab");
  const panel = page.locator("[data-tool]");
  await panel.getByRole("combobox").nth(1).selectOption("Offline");
  await expect(panel).toContainText("3 of 8 checks passed");
  await panel.getByRole("checkbox").first().check();
  await expect(panel).toContainText("4 of 8 checks passed");
  await panel.getByLabel("Trip days").fill("-1");
  await panel.getByText("Download ↓").click();
  await expect(panel).toContainText("Fix the input");
});
