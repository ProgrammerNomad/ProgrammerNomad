# Nomad Programmer search review · 1 January 2027

## What the export measures

The seven Search Console CSVs cover 80 reported days from 12 October to 30 December 2026. Web search was filtered to queries with at least three words. The chart shows 691 impressions and zero clicks. Desktop accounted for 664 impressions and mobile for 27. This excludes short searches such as “nomad programmer”. Check the unfiltered property before drawing conclusions about overall traffic.

The 79 query rows and 27 page rows are separate reports. They cannot tell us which page appeared for each query, whether an AI answer appeared or why someone did not click. Two page rows include fragments. The 25 distinct paths all deserve a working destination.

## What changed locally

| Existing destination | Impressions | Average position | Reader benefit |
| --- | ---: | ---: | --- |
| /field-notes/nomad-remote-work | 445 | 4.23 | A programming plan for different travel days, including backpacking and commuting. Linked from home. |
| /field-notes/offline-coding-travel | 159 | 3.33 | A 25-minute offline session with a clear stopping point. |
| /gear | 21 | 9.57 | Three packing scenarios to help readers choose equipment. |
| /field-notes/developer-internet-backup | 18 | 3.28 | A message readers can send to a hotel before booking. |

The largest query recorded 255 impressions for programming while traveling. Two backpacking variants recorded 74 and 40, digital nomad programming tips recorded 64 and two commuter variants recorded 29 and 15. These readers share a planning problem. Keep a single guide and let the offline article handle setup.

Three .NET tutorial variants recorded 46 impressions combined. They call for a working exercise. The new /field-notes/offline-dotnet-travel-log teaches a C# trip log with local input, error handling and expected results. The sample ran with the .NET 11 SDK after restore. Physical network disconnection was not tested.

Five video pages returned 404 on the live check. The local video library combines recent uploads and a 35-video catalog, including those five IDs. Before uploads leave the feed, archive their verified metadata in content/youtube/catalog.json. Review removed or private videos before each release.

The sitemap now includes the video library and paginated field notes. Page titles use the site branding once. Article metadata identifies the author and cover where available. Field notes render on request to check linked projects against current public visibility. Monitor response time and GitHub rate limits.

## Release and measurement

1. After deployment, verify the [sitemap](https://www.nomadprogrammer.in/sitemap.xml), submit it in Search Console and inspect the four priority pages, the C# guide and video IDs jLPh3DCiqkI, Oz65gpUq9q0, -Vpb8nXS4NI, XfjmAVBLyVA and jn2OLn_xonc. Check Google's selected canonical, indexing and rendered content.
2. Compare 28 complete days after indexing with the previous 28 days. Repeat with the same query filter and without it. Filter by each page first, then inspect queries, clicks, impressions, CTR and position by country and device. Record the release date. Treat small samples cautiously.
3. If impressions persist with low clicks at similar positions, inspect actual result titles and competing answers. Test one promise at a time, such as the timed exercise or downloadable example. Track genuine referral visits separately from search impressions.
4. Keep useful answers in visible text and verify crawler access through the production CDN. Public robots rules allowed crawling during review. Follow [Google's AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) and [OpenAI's crawler guidance](https://developers.openai.com/api/docs/bots). Search visibility and model training are separate decisions.

## Follow-up content release

The local Writing collection now includes six illustrated articles. The following list records their scope and how to check them again.

| Writing slug | Evidence or repeatable check |
| --- | --- |
| camping-laptop-battery-test | Two-session test protocol. Replace example numbers only after measuring a real device. |
| motorcycle-laptop-packing | Packing rehearsal with Pangi photographs. Weigh the actual kit before reporting its mass. |
| commuter-coding-exercise | Reproduce the negative duration and run five corrected assertions. |
| countrykit-offline-sqlite | Import the pinned public dataset and query the closed and reopened file. |
| npm-ci-before-travel | Original draft expanded. Reproduce ENOTCACHED and confirm the prepared cache installs offline. |
| offline-mobile-trip-notes | Download /examples/trip-notebook.zip, stop the server and test saved and unsaved changes in separate tabs. |

The Leh and Dharkundi journals now separate published estimates from the actual photo timestamps. Recheck road distances if a recorded route becomes available. The earlier content ideas below describe the original demand.

## Original content priorities

- Gear and camping go first. Equipment for travelers recorded 31 impressions and camping for developers recorded 10. Add a real packed-kit photo, measured weight and an actual battery test before considering a separate camping guide.
- Rewa to Dharkundi distance recorded five impressions. Add verified endpoints, trip date and route distance to the existing story when a route record is available. Avoid guessing from a straight-line map.
- Add a short firsthand summary and timestamps to the restored Phuket market video after reviewing the footage. Confirm any current opening hours before publishing them.
- For Shiprocket WordPress plugin searches, improve the existing public project page with a tested setup and screenshot. Recheck repository visibility first.
- Revisit offline npm or mobile development tutorials if demand repeats in the next export and a reproducible exercise is ready. Avoid publishing separate pages for minor wording changes.

## Local acceptance after the six articles

The production crawl found 231 distinct paths including all six articles and both existing journals. Chromium loaded every main image on those eight pages at 360 and 1440 pixels without horizontal page overflow. The notebook download worked at both widths. The browser exercise was tested with a mobile viewport on desktop Chromium.

## Earlier baseline

Content validation, 46 tests and the production build passed. The local production crawl covered 217 unique sitemap paths including all 25 exported paths. It checked successful responses, one H1, title uniqueness, description presence, canonical paths, noindex flags and JSON-LD parsing. Links into work, writing, videos and field notes were checked against the sitemap. These checks do not establish live indexing or rankings.
