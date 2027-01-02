import { test, expect } from "@playwright/test";
const topics = {
  "portable-development-environment": "All four prerequisites ready",
  "train-travel-remote-work-india": "18 minutes",
  "offline-development-workflow": "Assertions can run",
  "vscode-intellij-offline": "69 seconds",
  "camping-laptop-battery-test": "50 percentage points",
  "travel-expense-tracker": "200 INR",
  "mobile-data-remote-work": "1.79 GB",
  "motorcycle-laptop-packing": "difference 0 kg",
  "shivrajpur-beach": "People → Detail",
  "dashpix-travel-dashboard": "Weather stale",
};
for (const [slug, result] of Object.entries(topics))
  test("interactive article " + slug, async ({ page }) => {
    await page.route("https://**/*", (r) => r.abort());
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/writing/" + slug, { waitUntil: "load" });
    const panel = page.locator("[data-run]");
    await panel.getByRole("button").nth(1).click();
    await expect(panel.locator("output")).toContainText(result);
    await expect(page.locator("main figure img").first()).toBeAttached();
    for (const width of [320, 360, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate(
        (w) =>
          (document.documentElement.dataset.theme =
            w === 390 || w === 1280 ? "light" : "dark"),
        width,
      );
      // Container query units settle on the next layout after a viewport change.
      await page.evaluate(
        () =>
          new Promise<void>((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
          ),
      );
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        slug + " at " + width,
      ).toBe(true);
      expect(
        await panel.evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      ).toBe(true);
    }
  });
test("reading panel has room on both sides of the text", async ({ page }) => {
  await page.goto("/writing/building-nomad-programmer");
  const body = page.locator("[data-reading-body] .prose").first();
  for (const width of [320, 768, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    expect(
      await body.evaluate((el) =>
        Math.min(
          parseFloat(getComputedStyle(el).paddingLeft),
          parseFloat(getComputedStyle(el).paddingRight),
        ),
      ),
    ).toBeGreaterThanOrEqual(16);
  }
});
test("restored films and learning directory are discoverable", async ({
  request,
}) => {
  const map = await (await request.get("/sitemap.xml")).text();
  const films = await (await request.get("/video-sitemap.xml")).text();
  expect(map).toContain("/paths</loc>");
  for (const slug of Object.keys(topics))
    expect(map).toContain("/writing/" + slug + "</loc>");
  for (const id of [
    "DZH0tjZxetg",
    "qMyDSgP3hWU",
    "9izcxPhPw6U",
    "Wni1tt9tVcU",
    "NvNR-hbgaSU",
    "-wTR2MjyZ1g",
    "ckPfzp1RMuQ",
  ]) {
    for (const list of [map, films])
      expect(list).toContain("/videos/" + id + "</loc>");
    const page = await request.get("/videos/" + id);
    expect(page.status()).toBe(200);
    expect(await page.text()).toContain("VideoObject");
  }
});
