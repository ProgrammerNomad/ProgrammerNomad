# Local search release

Owner deploys separately. Baseline from 1 January 2027 in SEARCH-REVIEW-20-LABS.md. That file describes the previous build. Do not interpret the 79 filtered queries as current demand.

## M1 and M2. Share previews and crawl verification

Run node scripts/share-cards.cjs after editing the four preview templates. Each PNG should measure 1200 by 630. Project and tool cards are served from /share/work/{slug} and /share/tools/{slug}. These are typeset cards, not application screenshots. Verify the social crawler receives image/png. Preview URLs can stay cached by social platforms. Check /robots.txt, /sitemap.xml, /video-sitemap.xml, /writing/feed.xml and the canonical on /writing/offline-web-app. Confirm production has the intended environment, then submit both sitemaps. Use URL Inspection on the main guide, the new benchmark, one tool and a film. Record the chosen canonical and first indexed date.

Plausible is optional. Configure NEXT_PUBLIC_PLAUSIBLE_DOMAIN only for the intended provider. Validate the existing script and goals in the production dashboard. Event names are Tool Interaction, Lab Interaction, Lab Steps Passed, Checklist Complete, Checklist Download and Repository Click. Lab Steps Passed counts only scenarios with explicit success states, once per mounted lab. Review referral and landing page dimensions separately. Never include pasted JSON, form text or search values in event properties.

## M3 and M4. Evidence

Ten project pages have a source revision and a specific exercise. Test these against the pinned checkout before making claims about results. Collect a redacted staging checkout, actual hardware battery log and measured packing weights. For films, use the original recording to verify speech, chapter times, image rights and route details. Check the player on the video landing page after consent. Review the Search Console video report after indexing. Compare genuine search crawler access with CDN logs. Keep training and search preferences separate.

## M5 through M8. Reproduce locally

From site run npm run validate:content, npm test, npm run build and npm run start. In a second terminal run npx --no-install playwright test. The optional historic comparison requires a separately running baseline on port 3001 and V3_COMPARE. Run npx --no-install tsx scripts/atlas-benchmark.ts for the standalone poster comparison. Check /tools at 320, 390, 768 and 1440 pixels in both themes. Compare the station and country sources linked below the finders when refreshing the bundled snapshots. The Indian station export has conflicting location fields on SINA. Confirm against a current operator directory before restoring that field. Confirm the rights to redistribute the station dataset before release.

The first five Writing archive pages remain valid, page 6 now contains the final story. Legacy pages beyond the current archive through 15 redirect to the corresponding six-entry group. Review average page experience using field data after deployment.

## M9. Copy drafts for the owner

Use only after confirming each public target loads. No changes to external accounts are part of this release.

| Destination | Suggested addition |
| --- | --- |
| CountryKit README | [Test a shared dialing prefix](https://www.nomadprogrammer.in/tools/country-code-finder) and compare ISO keys before building a phone selector. |
| Indian Railway Station Search README | [Try a multilingual station lookup](https://www.nomadprogrammer.in/tools/railway-station-finder) with NDLS and नई दिल्ली. |
| Shiprocket Woo Shipping README | [Follow a checkout rate debugging exercise](https://www.nomadprogrammer.in/writing/shiprocket-woocommerce-rates) with a sample cart. |
| LikhaEditor README | [Rehearse saving a draft offline](https://www.nomadprogrammer.in/writing/offline-mobile-trip-notes) before building the persistence layer. |
| Nomad Alarm README | [Prepare a Flutter device for travel](https://www.nomadprogrammer.in/writing/flutter-development-travel) and test the development workflow before leaving. |
| Phuket Old Town film jLPh3DCiqkI | [Read the Thailand trip notes and photo credits](https://www.nomadprogrammer.in/field-notes/thailand-krabi-phuket-pattaya-2026). |
| Krabi film -Vpb8nXS4NI | [See where Krabi fits in the October journey](https://www.nomadprogrammer.in/field-notes/thailand-krabi-phuket-pattaya-2026). |
| Big Buddha film XfjmAVBLyVA | [Compare the Phuket stops with the full itinerary](https://www.nomadprogrammer.in/field-notes/thailand-krabi-phuket-pattaya-2026). |

## M10. Measurement log

Compare two complete 28 day periods with identical Search Console property, search type, device, country and query filters. Run python scripts/compare-search.py earlier/Queries.csv later/Queries.csv comparison.csv with a fresh output name. Blank metrics mean a query was absent from the export. Do this separately with and without the original three-word filter and on exact page exports. Start new pages at first confirmed indexing. Record direct AI citations separately from referral visits.

| Page | Deployment | First indexed | Canonical | Window | Clicks | Impressions | CTR | Position | Tool goals | AI referrals and citation evidence |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| /field-notes/nomad-remote-work | | | | | | | | | | |
| /field-notes/offline-coding-travel | | | | | | | | | | |
| /gear | | | | | | | | | | |
| /videos/jLPh3DCiqkI | | | | | | | | | | |
| /tools | | | | | | | | | | |
| /writing/atlas-svg-benchmark | | | | | | | | | | |
