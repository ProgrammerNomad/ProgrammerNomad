import { test, expect } from "@playwright/test";

const articles = [
  "offline-web-app",
  "portable-development-environment",
  "git-workflow-travel",
  "docker-offline-development",
  "nextjs-travel-dashboard",
  "flutter-development-travel",
  "local-ai-travel",
  "travel-expense-tracker",
  "building-nomad-programmer",
  "open-source-travel",
];
const expected = [
  "30 km",
  "Ready for the train",
  "Merge commit",
  "Exit code 0",
  "3 km",
  "1 saved",
  "2.79 GiB",
  "100 over budget",
  "Hidden project",
  "Ready for a maintainer",
];

test("each new tutorial has one listing in the sitemap and lab directory", async ({
  page,
  request,
}) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  await page.goto("/writing");
  for (const slug of articles) {
    expect(xml.split("/writing/" + slug + "</loc>")).toHaveLength(2);
    await expect(
      page.locator('#developer-labs a[href="/writing/' + slug + '"]'),
    ).toHaveCount(1);
  }
});

for (const [i, slug] of articles.entries()) {
  test(slug, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/writing/" + slug);
    const lab = page.locator("[data-lab]");
    await expect(lab).toBeVisible();
    const imgs = page.locator("main img");
    expect(await imgs.count()).toBeGreaterThanOrEqual(2);
    await imgs.evaluateAll(async (nodes) =>
      Promise.all(
        nodes.map(async (node) => {
          const im = node as HTMLImageElement;
          im.loading = "eager";
          await im.decode();
        }),
      ),
    );
    for (const width of [320, 360, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate(
        (w) =>
          (document.documentElement.dataset.theme =
            w === 360 || w === 1440 ? "light" : "dark"),
        width,
      );
      expect(
        await lab.evaluate((l) =>
          Math.max(
            l.scrollWidth - l.clientWidth,
            document.documentElement.scrollWidth - innerWidth,
          ),
        ),
      ).toBeLessThanOrEqual(1);
    }
    await page.setViewportSize({ width: 360, height: 800 });
    const change = async () => {
      if (i === 6 || i === 7)
        await lab
          .getByRole("spinbutton")
          .first()
          .fill(i === 6 ? "6" : "1200");
      else
        await lab
          .getByRole("button")
          .nth(i === 0 ? 1 : i === 5 ? 0 : 2)
          .click();
    };
    await change();
    await expect(lab.locator("output")).toContainText(expected[i]);
    await page.emulateMedia({ reducedMotion: "reduce" });
    if (i === 6 || i === 7) await lab.getByRole("spinbutton").first().fill("1");
    else
      await lab
        .getByRole("button")
        .nth(i === 5 ? 1 : 0)
        .click();
    await change();
    await expect(lab.locator("output")).toContainText(expected[i]);
    expect(
      await lab.evaluate(
        (n) =>
          n
            .getAnimations({ subtree: true })
            .filter((a) => a instanceof CSSAnimation).length,
      ),
    ).toBe(0);
    expect(errors).toEqual([]);
  });
}
