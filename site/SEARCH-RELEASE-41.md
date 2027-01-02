# Local release review | M21 to M30

Run npm ci, npm run build and npm run start from site. The prebuild and predev scripts copy the SQLite browser runtime and license from the locked sql.js package. Keep the new source files and example downloads together when publishing. The local preview uses http://127.0.0.1:3000.

## Review route

1. Open [Trip Lab](http://127.0.0.1:3000/tools/trip-lab). Try Camping. At the starting values the weight and power checks fail. Set the battery to 80 Wh and the pack to 5 kg. Complete the four tasks. Check print, download and copy scenario. A copied link restores inputs from a fragment and leaves personal checkmarks out.
2. Open [the training paths](http://127.0.0.1:3000/writing). The four routes also appear in search, the tools index and the sitemap.
3. Open the [train guide](http://127.0.0.1:3000/field-notes/nomad-remote-work) and check the worked power example and Git checklist. The offline setup guide and gear article target distinct problems. All kit weights and scenario prices are examples.
4. Download the C#, Java, SQLite, Docker and commuter kits. Rebuild from the articles with python scripts/learning-kits.py when examples change.
5. Review the new diagrams and test cases under /work/json-auto-formatter, /work/database-api-for-laravel and /work/date-and-time-range-picker. The Shiprocket guide links to the project only if visible. These are exercises, not claims about live integrations.
6. Inspect /videos/jLPh3DCiqkI and /video-sitemap.xml. The player still waits for consent. VideoObject, social previews and sitemap now describe the same privacy-enhanced player. No unverified transcripts, chapter times, product screenshots, field weights or fuel reports were added. The Thailand reference images are credited travel references, not frames from the films.
7. Journals with no recorded cost offer a personal budget calculation. Nine single-article tag pages retain their URLs and now connect to a relevant exercise and learning path.

## New tools

* [Offline development simulator](http://127.0.0.1:3000/tools/offline-development-simulator)
* [Developer backpack packing optimizer](http://127.0.0.1:3000/tools/packing-optimizer)
* [API response visualizer](http://127.0.0.1:3000/tools/api-response-visualizer)
* [Git branch visualizer](http://127.0.0.1:3000/tools/git-branch-visualizer)
* [SQLite query playground](http://127.0.0.1:3000/tools/sql-playground)
* [JavaScript regex playground](http://127.0.0.1:3000/tools/regex-playground)
* [JSON tree explorer](http://127.0.0.1:3000/tools/json-tree-explorer)
* [Internet speed requirements calculator](http://127.0.0.1:3000/tools/internet-speed-calculator)
* [Motorcycle fuel range calculator](http://127.0.0.1:3000/tools/motorcycle-fuel-range)
* [Digital nomad destination comparison](http://127.0.0.1:3000/tools/nomad-destination-comparator)

The API and offline workflows are simulations. SQL runs locally in SQLite on fictional data. SQL and regex workers have time limits. All 41 tools link to published guides and have a contextual incoming link from outside the tools directory.

## Validation

The final crawl reached 311 of 311 sitemap pages from home, including 101 project pages, 35 video pages and 41 tools. All returned 200, had one H1, production canonical URLs, unique titles and descriptions, structured data and OG images. All 41 tool preview image endpoints responded with images. Public project counts depend on anonymous GitHub visibility at runtime.

The first full Chromium run passed 126 cases, failed two and skipped the optional performance comparison. After corrections the final targeted run passed 63 of 63 across studio, site atlas, tools and Trip Lab. The isolated comparison requires a separate original baseline server. A transient archive hydration error on an intermediate run did not recur in the final run. Recheck with npx playwright test site-atlas.spec.ts --repeat-each=3 if observed again.

## Publication and evidence

No deployment, submission or external publishing. OUTREACH-DRAFTS.md contains local suggestions for 35 videos and five repositories. Regenerate with node scripts/outreach-drafts.cjs after catalog changes. Confirm public visibility and ownership before using a draft.

Configure NEXT_PUBLIC_PLAUSIBLE_DOMAIN at build time if analytics are desired. Check Guide to Tool, Tool Interaction, Tool Export, Trip Print Requested, Trip Link Requested, Trip Plan Export, Trip Lab Ready and Repository Click in a live session. Ready requires all eight checks. Requests do not confirm a successful print or share. No user-entered values are added to event properties. Use the dashboard's referral reports for AI sources and visitor frequency metrics where available. No persistent identifier was added to track returning visitors.

After publication verify 14 new canonical pages, the sitemap and video discovery in Search Console. Check CDN access logs for search crawlers. Compare a fresh unfiltered baseline with 28 and 90 days after indexing by landing page, country, device and position band. Keep query-level and page-level impressions separate. Track exports and referrals independently of rankings. The older 79 queries cannot establish an uplift.
