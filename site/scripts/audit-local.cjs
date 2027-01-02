// Validate the production build only on loopback. No analytics or deployment.
const assert = require("node:assert/strict");
const host = "http://127.0.0.1:3000",
  origin = "https://www.nomadprogrammer.in";
async function get(path) {
  if (!path.startsWith("/") || path.startsWith("//")) throw Error(path);
  const r = await fetch(host + path, { redirect: "manual" });
  assert.equal(r.status, 200, path);
  return r;
}
async function audit() {
  const xml = await (await get("/sitemap.xml")).text();
  const urls = [...xml.matchAll(/<loc>([^<]+)/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  const all = new Set(urls),
    titles = new Set(),
    desc = new Set(),
    links = new Map(),
    extras = new Set(),
    tools = new Set(),
    incoming = new Set();
  assert.equal(all.size, urls.length);
  let next = 0;
  async function walk() {
    while (next < urls.length) {
      const p = urls[next++],
        html = await (await get(p)).text();
      assert.equal((html.match(/<h1[ >]/g) || []).length, 1, p);
      assert(!/name="robots" content="[^"]*noindex/i.test(html), p);
      const can = html.match(/rel="canonical" href="([^"]+)/)?.[1];
      assert.equal(can, origin + (p === "/" ? "" : p), p);
      for (const [set, v] of [
        [titles, html.match(/<title>(.*?)<\/title>/)?.[1]],
        [desc, html.match(/name="description" content="([^"]+)/)?.[1]],
      ]) {
        assert(v && !set.has(v), p + " missing or duplicated metadata");
        set.add(v);
      }
      const tags = [
        ...html.matchAll(
          /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
        ),
      ].map((m) => JSON.parse(m[1])["@type"]);
      assert(tags.length, p);
      if (p.startsWith("/tools/")) {
        tools.add(p);
        assert(tags.includes("WebApplication"), p);
      }
      if (p.startsWith("/paths/")) assert(tags.includes("ItemList"), p);
      if (p.startsWith("/videos/")) assert(tags.includes("VideoObject"), p);
      if (p === "/research") assert(tags.includes("Dataset"), p);
      const image = html.match(/property="og:image" content="([^"]+)/)?.[1];
      assert(image, p);
      if (/^\/(tools|paths)\//.test(p)) {
        assert.equal(image, origin + "/share" + p);
        const r = await get("/share" + p);
        assert.match(r.headers.get("content-type"), /^image\//);
        await r.arrayBuffer();
      }
      const paths = (t) =>
        [...t.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)].map((m) => m[1]);
      links.set(p, paths(html));
      for (const l of links.get(p)) if (!all.has(l)) extras.add(l);
      if (!p.startsWith("/tools"))
        for (const l of paths(
          html.split("<main")[1]?.split("</main>")[0] || "",
        ))
          incoming.add(l);
    }
  }
  await Promise.all(Array.from({ length: 3 }, walk));
  const seen = new Set(["/"]);
  for (const p of seen)
    for (const l of links.get(p)) if (all.has(l)) seen.add(l);
  assert.equal(seen.size, all.size);
  for (const p of tools) assert(incoming.has(p), "Needs contextual link " + p);
  for (const l of extras) await (await get(l)).arrayBuffer();
  console.log({
    pages: seen.size,
    tools: tools.size,
    paths: urls.filter((x) => x.startsWith("/paths/")).length,
    assets: extras.size,
    titles: titles.size,
    descriptions: desc.size,
  });
}
audit().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
