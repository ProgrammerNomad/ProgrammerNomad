import { test, expect } from "@playwright/test";

const exercises = [
  "offline-devops-ci",
  "android-debugging-backpack",
  "two-day-offline-coding-plan",
  "sqlite-backup-recovery",
  "shiprocket-woocommerce-rates",
  "vscode-intellij-offline",
  "offline-javascript-game",
  "csv-sqlite-travel-data",
  "lightweight-programming-kit",
  "offline-first-travel-app",
];
const results = [
  "Simulated runner",
  "missing build dependency",
  "6 of 6",
  "Keys 1 and 2",
  "external fulfillment",
  "Compile with javac",
  "Route complete",
  "37 km",
  "3120 g",
  "zero pending",
];
test("each lab has one sitemap entry and a directory link", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  await page.goto("/writing");
  for (const slug of exercises) {
    expect(sitemap.split("/writing/" + slug + "</loc>")).toHaveLength(2);
    await expect(
      page.locator('#developer-labs a[href="/writing/' + slug + '"]'),
    ).toHaveCount(1);
  }
});
for (const [index, slug] of exercises.entries()) {
  test(slug, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/writing/" + slug);
    const lab = page.locator("[data-lab]");
    await expect(lab).toBeVisible();
    const buttons = lab.getByRole("button");
    const out = lab.locator("output");
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate(
        (w) =>
          (document.documentElement.dataset.theme =
            w === 390 || w === 1440 ? "light" : "dark"),
        width,
      );
      await expect
        .poll(() =>
          lab.evaluate((l) =>
            Math.max(
              l.scrollWidth - l.clientWidth,
              document.documentElement.scrollWidth - innerWidth,
            ),
          ),
        )
        .toBeLessThanOrEqual(1);
    }
    const photos = page.locator("main img");
    expect(await photos.count()).toBeGreaterThanOrEqual(2);
    await photos.evaluateAll(async (nodes) =>
      Promise.all(
        nodes.map(async (node) => {
          const img = node as HTMLImageElement;
          img.loading = "eager";
          await img.decode();
        }),
      ),
    );
    await page.setViewportSize({ width: 360, height: 810 });
    if (index === 2) {
      for (const box of await lab.getByRole("checkbox").all())
        await box.check();
      const download = page.waitForEvent("download");
      await lab.getByRole("link").click();
      expect((await download).suggestedFilename()).toBe("offline-plan.txt");
    } else if (index === 6) {
      for (const i of [0, 0]) await buttons.nth(i).click();
      await expect(out).toContainText("Blocked");
      for (const i of [2, 2, 1, 1, 0, 0, 0, 1]) await buttons.nth(i).click();
    } else if (index === 7) {
      await expect(out).toContainText("30 km");
      await lab.locator("textarea").fill("a,18\nb,12\na,18\nc,7");
    } else if (index === 8) {
      await lab.getByRole("spinbutton").nth(1).fill("580");
    } else if (index === 9) {
      for (let i = 0; i < 3; i++) await buttons.first().click();
    } else {
      for (const button of await buttons.all()) {
        await button.click();
        await expect(button).toHaveAttribute("aria-pressed", "true");
      }
    }
    await expect(out).toContainText(results[index]);
    expect(
      await lab.evaluate(
        (el) =>
          el
            .getAnimations({ subtree: true })
            .filter((a) => a instanceof CSSAnimation).length,
      ),
    ).toBe(0);
    expect(errors).toEqual([]);
  });
}
