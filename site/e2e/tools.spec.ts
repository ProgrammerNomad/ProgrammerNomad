import { test, expect } from "@playwright/test";
import { tools } from "../src/lib/tools";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    sessionStorage.setItem("nomad-expedition-v2", "seen"),
  );
});
for (const [i, t] of tools.slice(0,10).entries()) {
  test(t.slug, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 750 });
    await page.goto("/tools/" + t.slug);
    const panel = page.locator("[data-tool]"),
      input = panel.locator("input,textarea").first(),
      result = panel.getByRole("status");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(t.title);
    await expect(result).toContainText(
      [
        "4.00 hours",
        "0.80 kg",
        "3.73 GiB",
        "Delhi",
        "03:30",
        "12,100",
        "1 match",
        "git switch",
        "0 / 6",
        "matches",
      ][i],
    );
    if (i === 8) {
      await panel.getByRole("checkbox").first().check();
    } else
      await input.fill(
        [
          "30",
          "4",
          "16",
          "{",
          "2027-07-15T09:00",
          "5",
          "नई दिल्ली",
          "-bad",
          "",
          "IND",
        ][i],
      );
    if (i === 6) await expect(panel).toContainText("NEW DELHI");
    else if (i === 3) await expect(result).not.toContainText("Delhi");
    else if (i === 9) await expect(panel).toContainText("+91");
    else
      await expect(result).toContainText(
        [
          "2.00 hours",
          "kg over",
          "7.45 GiB",
          "",
          "04:30",
          "13,750",
          "",
          "letters",
          "1 / 6",
          "",
        ][i],
      );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
    await panel.getByRole("button", { name: /Reset/ }).click();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(panel.locator("i").first()).toHaveCSS(
      "animation-name",
      "none",
    );
  });
}
test("archive, tool discovery and preview", async ({ request }) => {
  const res = await request.get("/writing/page/15");
  expect(res.url()).toMatch(/writing\/page\/5$/);
  expect(res.ok()).toBeTruthy();
  const xml = await (await request.get("/sitemap.xml")).text();
  for (const t of tools) expect(xml).toContain("/tools/" + t.slug + "<");
  expect((await request.get("/share/work/jodkit")).status()).toBe(404);
  expect(
    (await request.get("/share/tools/json-formatter")).headers()[
      "content-type"
    ],
  ).toContain("image/png");
});

test("clock exposes skipped and repeated New York hours", async ({ page }) => {
  await page.goto("/tools/timezone-converter");
  await page
    .getByRole("combobox", { name: "From", exact: true })
    .selectOption("America/New_York");
  await page
    .getByRole("combobox", { name: "To", exact: true })
    .selectOption("UTC");
  const field = page.locator("input[type=datetime-local]");
  const status = page.locator("[data-tool] [role=status]");
  await field.fill("2027-03-14T02:30");
  await expect(status).toContainText("does not exist");
  await field.fill("2027-11-07T01:30");
  await expect(status).toContainText("05:30");
  await expect(status).toContainText("06:30");
});
test("checklist download preserves only the selected checks", async ({
  page,
}) => {
  await page.goto("/tools/offline-development-checklist");
  const panel = page.locator("[data-tool]");
  await panel.getByRole("checkbox").first().check();
  const uri = await panel.locator("a[download]").getAttribute("href");
  expect(
    decodeURIComponent(uri!.split(",")[1])
      .split("\n")
      .filter((s) => s.startsWith("[x]")),
  ).toHaveLength(1);
});
test("the tool directory and all workbenches fit in both themes", async ({
  page,
}) => {
  test.setTimeout(90000);
  for (const path of ["/tools", ...tools.map((t) => "/tools/" + t.slug)]) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, theme] of [
      [320, "light"],
      [390, "dark"],
      [768, "light"],
      [1440, "dark"],
    ] as const) {
      await page.setViewportSize({ width, height: 850 });
      await page.evaluate(
        (theme) => (document.documentElement.dataset.theme = theme),
        theme,
      );
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth <=
            document.documentElement.clientWidth,
        ),
        path + " at " + width,
      ).toBe(true);
    }
  }
});
