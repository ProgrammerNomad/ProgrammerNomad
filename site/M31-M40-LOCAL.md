# Local review for 2 January 2027

Based on 1bb6546. Owner handles deployment. Search Console exports stay outside public assets.

| Milestone | Local change | Review |
|---|---|---|
| M31 | Search baseline and optional Plausible events for referrals and activities | See SEARCH-BASELINE-2027-01-02.md. Referrals cannot establish citations. |
| M32 | Four learning paths with saved checklists, questions, downloads and share images | Check a step, reload and clear progress on /paths/offline-development. |
| M33 | /research publishes measured sizes for six exercise archives and eight field protocols | Reproduce with node scripts/measure-kits.mjs. No hardware performance claims. |
| M34 | Ten work pages include project exercises, expected observations and practice links | Try /work/fynos and /work/gitsyncwp. Exercises are suggestions, not test results for those repositories. |
| M35 | Travel stories include an expandable work stop calculator | Enter a room rate and nights. Unknowns stay blank. |
| M36 | Journey planning links connect travel, bandwidth and road calculators | Open /field-notes/leh-diskit-2025 and choose Plan stops. Verify the editable 112 km transfer. Only four stories have preset leg distances. |
| M37 | Two priority guide revisions and related coding article links | Start with /field-notes/nomad-remote-work and /field-notes/offline-coding-travel. |
| M38 | Four films linked to matching Thailand notes, support for verified timestamped chapters | Chapter and transcript records stay empty pending checked source material. |
| M39 | 35 video and 10 repository suggestions | OUTREACH-DRAFTS.md is local only. Recheck relevance and public visibility before using any draft. |
| M40 | Local sitemap crawl, structured data checks, generated images, responsive and functional checks | Run npm run audit:local against the production build on port 3000. |

## New tools

- [JSON diff checker](http://127.0.0.1:3000/tools/json-diff)
- [JSON to CSV converter](http://127.0.0.1:3000/tools/json-to-csv)
- [Markdown table generator](http://127.0.0.1:3000/tools/markdown-table)
- [Cron schedule visualizer](http://127.0.0.1:3000/tools/cron-visualizer)
- [CSS Grid playground](http://127.0.0.1:3000/tools/css-grid-playground)
- [Flexbox playground](http://127.0.0.1:3000/tools/flexbox-playground)
- [JavaScript event loop visualizer](http://127.0.0.1:3000/tools/event-loop)
- [SQL JOIN visualizer](http://127.0.0.1:3000/tools/sql-joins)
- [Git merge conflict simulator](http://127.0.0.1:3000/tools/merge-conflict)
- [HTTP status code explorer](http://127.0.0.1:3000/tools/http-status)
- [Developer laptop battery benchmark](http://127.0.0.1:3000/tools/battery-benchmark)
- [Offline development readiness score](http://127.0.0.1:3000/tools/offline-score)
- [Motorcycle trip expense splitter](http://127.0.0.1:3000/tools/ride-split)
- [Road trip stop planner](http://127.0.0.1:3000/tools/road-stops)
- [Petrol vs electric trip cost](http://127.0.0.1:3000/tools/petrol-vs-electric)
- [Remote work data planner](http://127.0.0.1:3000/tools/remote-data)
- [Travel photography storage calculator](http://127.0.0.1:3000/tools/photo-storage)
- [Monthly workation cost calculator](http://127.0.0.1:3000/tools/workation-month)
- [International meeting planner](http://127.0.0.1:3000/tools/world-meeting)
- [Motorcycle luggage balance calculator](http://127.0.0.1:3000/tools/luggage-balance)

## Local checks

Production build, content validation, lint, typecheck and 60 unit tests passed. Chromium passed 150 tests on rerun after three initial failures. The optional V3 comparison requires a separate server on 3001 and was skipped. After the final mono font fallback change the build and 25 theme and tool tests passed. With delayed fonts, the mobile coding guide layout shift was 0.018 in one local check. This is a lab observation only.

The final crawl reached all 332 sitemap URLs, with 332 distinct titles and descriptions, 61 tool pages, four paths and 65 tool and path share image responses. All 34 candidate landing paths resolve in the sitemap when normalizing home to /. No deployment, outreach, authenticated analytics delivery or search indexing verification was performed.
