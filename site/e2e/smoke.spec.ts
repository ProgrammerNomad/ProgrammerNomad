import { test, expect } from "@playwright/test";

test("home loads with hero headline", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: /Tech by profession.*Traveler by soul/i,
    }),
  ).toBeVisible();
});

test("draft work slug returns 404", async ({ request }) => {
  const res = await request.get("/work/domain-data-platform");
  expect(res.status()).toBe(404);
});

test("published work slug returns 200", async ({ request }) => {
  const res = await request.get("/work/laracorekit");
  expect(res.status()).toBe(200);
});

test("keyboard focus visible on skip link target", async ({ page }) => {
  await page.goto("/");
  const intro = page.getByRole("button", { name: /Skip intro/ });
  await expect(intro).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(intro).toBeHidden();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("unavailable project stays out of the public site", async ({ request }) => {
  expect((await request.get("/work/jodkit")).status()).toBe(404);
  for (const path of ["/work", "/about", "/sitemap.xml"]) {
    const response = await request.get(path);
    expect(response.ok()).toBe(true);
    expect(await response.text()).not.toMatch(/jodkit/i);
  }
});
