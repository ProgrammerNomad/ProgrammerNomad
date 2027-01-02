// Read-only check. Never submit a synthetic page view to a live account.
import { chromium } from "playwright";
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  const events = [];
  await page.route("**/*", async (route) => {
    const request = route.request(),
      url = new URL(request.url());
    if (url.hostname === "www.nomadprogrammer.in" && request.method() === "GET")
      return route.continue();
    if (
      url.hostname === "plausible.io" &&
      request.resourceType() === "script"
    ) {
      events.push(url.pathname);
      return route.fulfill({
        contentType: "application/javascript",
        body: "/* analytics blocked for inspection */",
      });
    }
    await route.abort();
  });
  const response = await page.goto("https://www.nomadprogrammer.in/", {
    waitUntil: "domcontentloaded",
  });
  if (!response?.ok()) throw Error("Homepage unavailable");
  const tag = page.locator('script[src*="plausible.io/"]').first();
  await tag.waitFor({ state: "attached", timeout: 10000 }).catch(() => {});
  const domain = (await tag.count())
    ? await tag.getAttribute("data-domain")
    : null;
  console.log({ domain, attemptedScripts: events });
  if (!domain || !events.length) {
    console.error(
      "Plausible script configuration not observed. Check NEXT_PUBLIC_PLAUSIBLE_DOMAIN on the production build.",
    );
    process.exitCode = 1;
  } else
    console.log(
      "Script requested. Confirm actual event receipt in the owner dashboard.",
    );
} finally {
  await browser.close();
}
