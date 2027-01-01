# Search review after the ten programming labs

1 January 2027 · Nomad Programmer

## Decision

Release the tested version before commissioning another series. The public sitemap returned 192 URLs and none of the new labs. Each of the ten public article URLs returned HTTP 404. The local production build returned 253 URLs including every lab. All 36 distinct preview routes checked across the original targets, the new articles and the Writing directory served successfully. These are crawl checks only. They do not establish indexing.

## What changed

| Editorial fit | Earlier queries | Current queries | Earlier impressions | Current fit applied to historical impressions |
| --- | ---: | ---: | ---: | ---: |
| Direct | 26 | 43 | 616 | 645 |
| Partial | 33 | 26 | 51 | 36 |
| Missing focused answer | 10 | 0 | 14 | 0 |
| Skip | 10 | 10 | 10 | 10 |

Direct means a useful answer to the main task exists locally. Partial means a related page still misses a practical detail. Skip means weak relevance or unclear intent. These are editorial judgments. Seventeen queries moved to direct, including four DevOps variants, three game variants, two editor variants, one data engineering query, five mobile variants and two database variants. Ten impressions from ambiguous or low-fit terms do not justify dedicated pages.

All 79 rows match Queries.csv, including clicks, impressions and positions. Search type was Web (text-based), with a three-word minimum, 12 October-30 December 2026. The chart went from 227 impressions on 5 November-2 December to 386 on 3-30 December (+70%). Both periods had zero clicks. These dates predate the new articles. No later export was present. This sample cannot measure brand traffic, AI mentions or the articles' effect. Assignments below are suggested landing pages. The page and query exports do not link each query to a URL.

## Release checklist and public status

| Local article | Public status at review |
| --- | --- |
| [offline-devops-ci](http://127.0.0.1:3000/writing/offline-devops-ci) | 404 |
| [android-debugging-backpack](http://127.0.0.1:3000/writing/android-debugging-backpack) | 404 |
| [two-day-offline-coding-plan](http://127.0.0.1:3000/writing/two-day-offline-coding-plan) | 404 |
| [sqlite-backup-recovery](http://127.0.0.1:3000/writing/sqlite-backup-recovery) | 404 |
| [shiprocket-woocommerce-rates](http://127.0.0.1:3000/writing/shiprocket-woocommerce-rates) | 404 |
| [vscode-intellij-offline](http://127.0.0.1:3000/writing/vscode-intellij-offline) | 404 |
| [offline-javascript-game](http://127.0.0.1:3000/writing/offline-javascript-game) | 404 |
| [csv-sqlite-travel-data](http://127.0.0.1:3000/writing/csv-sqlite-travel-data) | 404 |
| [lightweight-programming-kit](http://127.0.0.1:3000/writing/lightweight-programming-kit) | 404 |
| [offline-first-travel-app](http://127.0.0.1:3000/writing/offline-first-travel-app) | 404 |

Five of seven video detail URLs from Pages.csv also returned 404. They account for 22 historical page impressions. Verify these restored local entries after release.

- [jLPh3DCiqkI](https://www.nomadprogrammer.in/videos/jLPh3DCiqkI)
- [Oz65gpUq9q0](https://www.nomadprogrammer.in/videos/Oz65gpUq9q0)
- [-Vpb8nXS4NI](https://www.nomadprogrammer.in/videos/-Vpb8nXS4NI)
- [XfjmAVBLyVA](https://www.nomadprogrammer.in/videos/XfjmAVBLyVA)
- [jn2OLn_xonc](https://www.nomadprogrammer.in/videos/jn2OLn_xonc)

1. After deployment, request each of the 15 public URLs. Check for 200, the intended article or film, an indexable response and a self-referencing canonical. Confirm they are present in the [public sitemap](https://www.nomadprogrammer.in/sitemap.xml). Total counts can fluctuate with public repository visibility and video updates.
2. Submit the sitemap in Search Console and inspect the two main guides, one new lab and the restored Phuket page. Check Google's selected canonical and rendered text.
3. The local Writing directory links to all ten labs. The following four pages had no direct links to the new labs. Add descriptive links in the relevant paragraphs.
   - /field-notes/nomad-remote-work → two-day plan with downloadable checklist
   - /field-notes/offline-coding-travel → local CI and editor setup
   - /gear → weight calculator and Android USB diagnostics
   - /work/shiprocket-woo-shipping → shipping rate tutorial. Align the project description with verified rate and serviceability features before claiming label creation.
4. The broad guide and two-day lab both start with “How to Code While Traveling”. Keep the broad guide as the entry point. Test “Two-Day Offline Coding Plan With a Downloadable Checklist” for the narrower lab. Check actual impressions by query and page before diagnosing overlap. [Google title guidance](https://developers.google.com/search/docs/appearance/title-link)

## Where to invest

- Six broad travel-programming queries accounted for 466 impressions. The page report separately lists 445 for the remote-work guide and 159 for offline coding. Never add those page and query totals. Give each guide one specific exercise above the first long section.
- The remaining 36 partial impressions comprise Phuket market and food (12), wider Phuket (3), Rewa (6), traveling web developers (4), other Thailand videos (4), Indian route questions (4), place comparisons (2) and station lookup (1).
- Build one new programming tutorial first, **Run a web app without Wi-Fi**. Include a small local API fixture, packaged fonts, a cold browser restart and a before/after network trace. Distinguish this from the npm installation and mobile draft exercises.
- Improve the Phuket page with verified footage timestamps, an annotated walking map and first-hand stall notes. Verify the ashram gate and road distance for Rewa. Keep an estimate separate from measured travel. Add comparisons within existing journals.
- For original evidence, publish the exact sample fixtures and expected console outputs, a measured battery run and a redacted Android or checkout test. Leave simulations labeled. Make key steps readable before interacting with animations. [Google AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- The public robots file allowed all crawlers. Verify real Googlebot and OAI-SearchBot requests in hosting logs for unexpected blocks. OAI-SearchBot controls ChatGPT search discovery independently of GPTBot training preferences. [OpenAI crawlers](https://developers.openai.com/api/docs/bots)

## Measure after publication

Record deployment and first indexed dates. Compare 28 complete days with the preceding 28 for the established pages, using the original filter and an unfiltered view. For brand-new pages track discovery, impressions and first clicks from indexing onward. Break down page, query, country and device. Desktop had 664 of 691 impressions in the export. Check the actual result on desktop before rewriting a high-position page. Track referral landing sessions separately from checklist downloads, exercise completions and project visits. Referral visits cannot measure answers that sent no clicks.

## All 79 historical queries

Every row received zero clicks. Links open local targets. The previous audit is retained for comparison.

| # | Query | Impr. | Pos. | Before → now | Suggested target | Action |
| ---: | --- | ---: | ---: | --- | --- | --- |
| 1 | how to programming for travelers | 255 | 4.14 | Direct → Direct | [/field-notes/nomad-remote-work](http://127.0.0.1:3000/field-notes/nomad-remote-work) | Link to the two-day plan and downloadable checklist from the opening. Test the general guide against its own actual queries. |
| 2 | how to programming for backpackers | 74 | 3.07 | Direct → Direct | [/field-notes/nomad-remote-work](http://127.0.0.1:3000/field-notes/nomad-remote-work) | Link to the two-day plan and downloadable checklist from the opening. Test the general guide against its own actual queries. |
| 3 | programming tips for digital nomads | 64 | 4.83 | Direct → Direct | [/field-notes/nomad-remote-work](http://127.0.0.1:3000/field-notes/nomad-remote-work) | Link to the two-day plan and downloadable checklist from the opening. Test the general guide against its own actual queries. |
| 4 | programming tips for backpackers | 40 | 3.38 | Direct → Direct | [/field-notes/nomad-remote-work](http://127.0.0.1:3000/field-notes/nomad-remote-work) | Link to the two-day plan and downloadable checklist from the opening. Test the general guide against its own actual queries. |
| 5 | programming equipment for travelers | 31 | 9.32 | Direct → Direct | [/writing/lightweight-programming-kit](http://127.0.0.1:3000/writing/lightweight-programming-kit) | Link from Gear. Replace sample values with a photo of a weighed kit when available. |
| 6 | programming tips for commuters | 29 | 1.79 | Direct → Direct | [/writing/commuter-coding-exercise](http://127.0.0.1:3000/writing/commuter-coding-exercise) | Link the existing timetable example to the local CI lab. |
| 7 | .net tutorial for digital nomads | 27 | 5.3 | Direct → Direct | [/field-notes/offline-dotnet-travel-log](http://127.0.0.1:3000/field-notes/offline-dotnet-travel-log) | Package the tested project with sample data and an expected output file. |
| 8 | programming tips for travelers | 20 | 3.6 | Direct → Direct | [/field-notes/nomad-remote-work](http://127.0.0.1:3000/field-notes/nomad-remote-work) | Link to the two-day plan and downloadable checklist from the opening. Test the general guide against its own actual queries. |
| 9 | .net tutorial for backpackers | 17 | 3.41 | Direct → Direct | [/field-notes/offline-dotnet-travel-log](http://127.0.0.1:3000/field-notes/offline-dotnet-travel-log) | Package the tested project with sample data and an expected output file. |
| 10 | how to programming for commuters | 15 | 2.13 | Direct → Direct | [/writing/commuter-coding-exercise](http://127.0.0.1:3000/writing/commuter-coding-exercise) | Link the existing timetable example to the local CI lab. |
| 11 | how to programming for digital nomads | 13 | 8.54 | Direct → Direct | [/field-notes/nomad-remote-work](http://127.0.0.1:3000/field-notes/nomad-remote-work) | Link to the two-day plan and downloadable checklist from the opening. Test the general guide against its own actual queries. |
| 12 | how to camping for developers | 10 | 1 | Direct → Direct | [/writing/camping-laptop-battery-test](http://127.0.0.1:3000/writing/camping-laptop-battery-test) | Add measured battery trials when available. Keep example figures labeled. |
| 13 | mobile development tips for digital nomads | 5 | 2.8 | Partial → Direct | [/writing/android-debugging-backpack](http://127.0.0.1:3000/writing/android-debugging-backpack) | Show Android build output and real-device debugging once verified. |
| 14 | rewa to dharkundi distance | 5 | 10.2 | Partial → Partial | [/field-notes/dharkundi-purwa-2026](http://127.0.0.1:3000/field-notes/dharkundi-purwa-2026) | Verify the ashram gate and record actual road distance before quoting it. |
| 15 | how to devops for backpackers | 3 | 1 | Gap → Direct | [/writing/offline-devops-ci](http://127.0.0.1:3000/writing/offline-devops-ci) | Offer a downloadable failing example plus a redacted CI log for the same commit. |
| 16 | web development tips for backpackers | 3 | 1 | Partial → Partial | [/writing/npm-ci-before-travel](http://127.0.0.1:3000/writing/npm-ci-before-travel) | Offline package setup covers part of the question. Add a web project rehearsal with local fonts, API fixtures and a disconnected browser test. |
| 17 | how to database management for digital nomads | 3 | 6.33 | Partial → Direct | [/writing/sqlite-backup-recovery](http://127.0.0.1:3000/writing/sqlite-backup-recovery) | Bundle the Python scripts with disposable sample records. |
| 18 | programming equipment for digital nomads | 3 | 6.67 | Direct → Direct | [/writing/lightweight-programming-kit](http://127.0.0.1:3000/writing/lightweight-programming-kit) | Link from Gear. Replace sample values with a photo of a weighed kit when available. |
| 19 | .net tutorial for travelers | 2 | 1 | Direct → Direct | [/field-notes/offline-dotnet-travel-log](http://127.0.0.1:3000/field-notes/offline-dotnet-travel-log) | Package the tested project with sample data and an expected output file. |
| 20 | how to devops for digital nomads | 2 | 1 | Gap → Direct | [/writing/offline-devops-ci](http://127.0.0.1:3000/writing/offline-devops-ci) | Offer a downloadable failing example plus a redacted CI log for the same commit. |
| 21 | how to devops for travelers | 2 | 1 | Gap → Direct | [/writing/offline-devops-ci](http://127.0.0.1:3000/writing/offline-devops-ci) | Offer a downloadable failing example plus a redacted CI log for the same commit. |
| 22 | mobile development equipment for backpackers | 2 | 1 | Direct → Direct | [/writing/android-debugging-backpack](http://127.0.0.1:3000/writing/android-debugging-backpack) | Add a real cable comparison and test device details. Cross-link Gear. |
| 23 | mobile development tips for backpackers | 2 | 1 | Partial → Direct | [/writing/android-debugging-backpack](http://127.0.0.1:3000/writing/android-debugging-backpack) | Show Android build output and real-device debugging once verified. |
| 24 | npm tutorial for digital nomads | 2 | 5.5 | Direct → Direct | [/writing/npm-ci-before-travel](http://127.0.0.1:3000/writing/npm-ci-before-travel) | Retain the reproducible cache failure and solution. |
| 25 | old town phuket market | 2 | 7 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 26 | sunday market phuket | 2 | 10.5 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 27 | old town phuket | 2 | 19.5 | Partial → Partial | [/field-notes/thailand-krabi-phuket-pattaya-2026](http://127.0.0.1:3000/field-notes/thailand-krabi-phuket-pattaya-2026) | Connect the market and temple films to a short Old Town walk. |
| 28 | shiprocket wordpress plugin | 2 | 27 | Partial → Direct | [/writing/shiprocket-woocommerce-rates](http://127.0.0.1:3000/writing/shiprocket-woocommerce-rates) | Link from the plugin project page. Add a redacted staging run when available. |
| 29 | island tour from krabi | 2 | 27.5 | Partial → Partial | [/videos/-Vpb8nXS4NI](http://127.0.0.1:3000/videos/-Vpb8nXS4NI) | Confirm island names and stops from the footage. |
| 30 | kullu in winter | 2 | 50.5 | Direct → Direct | [/field-notes/himachal-manali-winter-2026](http://127.0.0.1:3000/field-notes/himachal-manali-winter-2026) | Keep dated winter observations separate from current conditions. |
| 31 | leh to diskit distance | 2 | 82.5 | Direct → Direct | [/field-notes/leh-diskit-2025](http://127.0.0.1:3000/field-notes/leh-diskit-2025) | Keep the sourced distance estimate separate from recorded stops. |
| 32 | c# tutorial for digital nomads | 1 | 1 | Direct → Direct | [/field-notes/offline-dotnet-travel-log](http://127.0.0.1:3000/field-notes/offline-dotnet-travel-log) | Package the tested project with sample data and an expected output file. |
| 33 | camping tips for developers | 1 | 1 | Direct → Direct | [/writing/camping-laptop-battery-test](http://127.0.0.1:3000/writing/camping-laptop-battery-test) | Add measured battery trials when available. Keep example figures labeled. |
| 34 | computational biology tips for travelers | 1 | 1 | Skip → Skip | - | Specialist topics outside the documented work. No new page. |
| 35 | data engineering tips for travelers | 1 | 1 | Gap → Direct | [/writing/csv-sqlite-travel-data](http://127.0.0.1:3000/writing/csv-sqlite-travel-data) | Offer the CSV fixture and expected rejection report as files. |
| 36 | database management tips for digital nomads | 1 | 1 | Partial → Direct | [/writing/sqlite-backup-recovery](http://127.0.0.1:3000/writing/sqlite-backup-recovery) | Bundle the Python scripts with disposable sample records. |
| 37 | devops tips for backpackers | 1 | 1 | Gap → Direct | [/writing/offline-devops-ci](http://127.0.0.1:3000/writing/offline-devops-ci) | Offer a downloadable failing example plus a redacted CI log for the same commit. |
| 38 | fpga programming tips for digital nomads | 1 | 1 | Skip → Skip | - | Specialist topics outside the documented work. No new page. |
| 39 | game development tips for backpackers | 1 | 1 | Gap → Direct | [/writing/offline-javascript-game](http://127.0.0.1:3000/writing/offline-javascript-game) | Add a downloadable standalone game and a second level. |
| 40 | game development tips for travelers | 1 | 1 | Gap → Direct | [/writing/offline-javascript-game](http://127.0.0.1:3000/writing/offline-javascript-game) | Add a downloadable standalone game and a second level. |
| 41 | how to game development for backpackers | 1 | 1 | Gap → Direct | [/writing/offline-javascript-game](http://127.0.0.1:3000/writing/offline-javascript-game) | Add a downloadable standalone game and a second level. |
| 42 | how to mobile development for backpackers | 1 | 1 | Partial → Direct | [/writing/offline-first-travel-app](http://127.0.0.1:3000/writing/offline-first-travel-app) | Link the offline-first app to the Android setup. Clarify web versus native scope. |
| 43 | how to mobile development for travelers | 1 | 1 | Partial → Direct | [/writing/offline-first-travel-app](http://127.0.0.1:3000/writing/offline-first-travel-app) | Link the offline-first app to the Android setup. Clarify web versus native scope. |
| 44 | intellij tutorial for digital nomads | 1 | 1 | Gap → Direct | [/writing/vscode-intellij-offline](http://127.0.0.1:3000/writing/vscode-intellij-offline) | Add side-by-side screenshots of a real offline debugging session. |
| 45 | mobile development equipment for digital nomads | 1 | 1 | Direct → Direct | [/writing/android-debugging-backpack](http://127.0.0.1:3000/writing/android-debugging-backpack) | Add a real cable comparison and test device details. Cross-link Gear. |
| 46 | vs code tutorial for backpackers | 1 | 1 | Gap → Direct | [/writing/vscode-intellij-offline](http://127.0.0.1:3000/writing/vscode-intellij-offline) | Add side-by-side screenshots of a real offline debugging session. |
| 47 | web development tips for travelers | 1 | 1 | Partial → Partial | [/writing/npm-ci-before-travel](http://127.0.0.1:3000/writing/npm-ci-before-travel) | Offline package setup covers part of the question. Add a web project rehearsal with local fonts, API fixtures and a disconnected browser test. |
| 48 | places to visit in phuket | 1 | 2 | Partial → Partial | [/field-notes/thailand-krabi-phuket-pattaya-2026](http://127.0.0.1:3000/field-notes/thailand-krabi-phuket-pattaya-2026) | Connect the market and temple films to a short Old Town walk. |
| 49 | old phuket town night market | 1 | 5 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 50 | phuket old town night market | 1 | 6 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 51 | paschim banga ki | 1 | 7 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
| 52 | phuket sunday night market | 1 | 7 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 53 | nomad tutorial for writers | 1 | 8 | Skip → Skip | - | Unclear writing tool intent. Check future query context first. |
| 54 | winter in himachal pradesh 2026 | 1 | 8 | Direct → Direct | [/field-notes/himachal-manali-winter-2026](http://127.0.0.1:3000/field-notes/himachal-manali-winter-2026) | Keep dated winter observations separate from current conditions. |
| 55 | rewa to dharkundi | 1 | 9 | Partial → Partial | [/field-notes/dharkundi-purwa-2026](http://127.0.0.1:3000/field-notes/dharkundi-purwa-2026) | Verify the ashram gate and record actual road distance before quoting it. |
| 56 | web development equipment for travelers | 1 | 9 | Direct → Direct | [/writing/lightweight-programming-kit](http://127.0.0.1:3000/writing/lightweight-programming-kit) | Link from Gear. Replace sample values with a photo of a weighed kit when available. |
| 57 | palampur or dharamshala which is better | 1 | 10 | Partial → Partial | [/field-notes/dharamshala-palampur](http://127.0.0.1:3000/field-notes/dharamshala-palampur) | Add a side-by-side choice for a workday versus a sightseeing day. |
| 58 | the nomad engineer | 1 | 10 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
| 59 | west bengal ka naya naam kya hai? | 1 | 11 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
| 60 | phuket street food | 1 | 12 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 61 | urban nomads udaipur | 1 | 12 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
| 62 | phuket thailand food market | 1 | 14 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 63 | phuket town night market | 1 | 14 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 64 | wat traimit golden buddha | 1 | 15 | Partial → Partial | [/videos/Oz65gpUq9q0](http://127.0.0.1:3000/videos/Oz65gpUq9q0) | Add a reviewed transcript and location. |
| 65 | nomad engineer real name | 1 | 16 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
| 66 | phuket old town market | 1 | 16 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 67 | wat chalong and big buddha | 1 | 17 | Partial → Partial | [/videos/XfjmAVBLyVA](http://127.0.0.1:3000/videos/XfjmAVBLyVA) | Annotate the two places and verify access before publishing visitor advice. |
| 68 | phuket night market | 1 | 22 | Partial → Partial | [/videos/jLPh3DCiqkI](http://127.0.0.1:3000/videos/jLPh3DCiqkI) | Annotate the original market footage with verified stops and timestamps. Keep a single market page. |
| 69 | dhordo or dholavira which is better | 1 | 26 | Partial → Partial | [/field-notes/rann-of-kutch](http://127.0.0.1:3000/field-notes/rann-of-kutch) | Compare the salt landscape with the archaeological visit. |
| 70 | wat wat wat | 1 | 36 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
| 71 | kullu manali in winter | 1 | 42 | Direct → Direct | [/field-notes/himachal-manali-winter-2026](http://127.0.0.1:3000/field-notes/himachal-manali-winter-2026) | Keep dated winter observations separate from current conditions. |
| 72 | srinagar railway station code | 1 | 44 | Partial → Partial | [/work/indian-railway-station-search](http://127.0.0.1:3000/work/indian-railway-station-search) | Illustrate a verified station lookup. Avoid publishing unverified station codes. |
| 73 | jispa to leh distance | 1 | 68 | Partial → Partial | [/field-notes/leh-keylong-2021](http://127.0.0.1:3000/field-notes/leh-keylong-2021) | Source endpoint-specific distance for the Jispa leg. |
| 74 | offline coding solutions | 1 | 72 | Direct → Direct | [/field-notes/offline-coding-travel](http://127.0.0.1:3000/field-notes/offline-coding-travel) | Keep the offline exercise links together. |
| 75 | mangawan madhya pradesh | 1 | 74 | Direct → Direct | [/field-notes/mangawan-2024](http://127.0.0.1:3000/field-notes/mangawan-2024) | Retain the existing journal. |
| 76 | fatehpur sikri direction | 1 | 77 | Partial → Partial | [/field-notes/fatehpur-sikri](http://127.0.0.1:3000/field-notes/fatehpur-sikri) | Add an approach map using verified entry points. |
| 77 | harsil valley to gangotri distance | 1 | 80 | Partial → Partial | [/field-notes/gangotri-harsil-circuit](http://127.0.0.1:3000/field-notes/gangotri-harsil-circuit) | Check village and temple road endpoints and include sourced distance. |
| 78 | harsil to gangotri | 1 | 82 | Partial → Partial | [/field-notes/gangotri-harsil-circuit](http://127.0.0.1:3000/field-notes/gangotri-harsil-circuit) | Check village and temple road endpoints and include sourced distance. |
| 79 | big buddha run | 1 | 86 | Skip → Skip | - | Ambiguous phrasing, other entities or unrelated intent. Avoid targeting. |
