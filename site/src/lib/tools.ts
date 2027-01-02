import { extraTools } from "./extra-tools";
export const tools = [
  {
    slug: "laptop-battery-calculator",
    title: "Laptop battery life calculator",
    summary:
      "Estimate coding time from usable watt-hours, average power draw and a reserve for saving work.",
    guide: "camping-laptop-battery-test",
    example:
      "A 60 Wh laptop running at 12 W with 20% held back gives four hours. Try 24 W to see what a long build costs.",
    method:
      "Use current full-charge capacity, not the original label. Multiply by the fraction available after reserve, then divide by measured watts. Starting below full? Enter only the energy remaining.",
  },
  {
    slug: "travel-backpack-calculator",
    title: "Travel backpack weight calculator",
    summary:
      "Balance your laptop, bag, chargers and personal items against a carry-on limit in kilograms.",
    guide: "lightweight-programming-kit",
    example:
      "A 1 kg backpack, 1.6 kg laptop, 0.6 kg accessories and 3 kg clothing leave 0.8 kg under a 7 kg limit.",
    method:
      "Weigh each group separately, including the empty bag. Add water and purchases before departure. Check the specific carrier and fare for size and weight rules.",
  },
  {
    slug: "local-ai-memory-calculator",
    title: "Local AI memory calculator",
    summary:
      "Estimate model weight size and available memory before downloading a quantized model for offline work.",
    guide: "local-ai-travel",
    example:
      "Eight billion parameters at four bits need about 3.73 GiB for raw weights. With 4 GiB set aside on a 16 GiB machine, about 8.27 GiB remains.",
    method:
      "Multiply billions of parameters by one billion and bits per weight, divide by eight, then divide by 2 to the power of 30. Reserve space for the OS, cache, runtime and context. Actual peak use varies.",
  },
  {
    slug: "json-formatter",
    title: "JSON formatter and validator",
    summary:
      "Inspect a JSON response, locate syntax errors and switch between indented and compact output in your browser.",
    guide: "offline-mobile-trip-notes",
    example:
      'Try {"city":"Delhi","days":2}. Add a trailing comma after 2 to see a parser error, then remove it and minify the record.',
    method:
      "Uses JavaScript JSON.parse and JSON.stringify. Repeated keys collapse and large numbers can round. Keep identifiers as strings and retain the original file. Use sample data without secrets.",
  },
  {
    slug: "timezone-converter",
    title: "Developer time zone converter",
    summary:
      "Convert a meeting time between cities and check the date on both sides of a handoff.",
    guide: "commuter-coding-exercise",
    example:
      "09:00 in Kolkata on 15 January 2027 is 03:30 in London. Change the month to July and compare the local hour.",
    method:
      "Choose the date and clock time at the source. Your browser applies its IANA time zone rules. During a repeated hour both instants appear. A skipped time needs a different input.",
  },
  {
    slug: "travel-budget-calculator",
    title: "Workation travel budget calculator",
    summary:
      "Estimate trip cost in INR with accommodation, daily expenses, return fare and a contingency allowance.",
    guide: "travel-expense-tracker",
    example:
      "Four nights at ₹1,500, five days at ₹600 and ₹2,000 travel cost ₹11,000 before a 10% buffer. Set aside ₹12,100.",
    method:
      "Count travel days separately from paid nights. Add food, data and local transport to the daily figure. Apply the percentage buffer to the subtotal once. The sample prices are illustrative.",
  },
  {
    slug: "railway-station-finder",
    title: "Indian railway station code finder",
    summary:
      "Look up Indian station names and codes using a local directory with Hindi and Gujarati search.",
    guide: "csv-sqlite-travel-data",
    example:
      "Type NDLS or नई दिल्ली to find New Delhi. Compare similar names by state and station code before choosing a train.",
    method:
      "Exact codes come first, followed by name or code prefixes and partial matches. This snapshot can contain stale names and locations. Confirm the station on your ticket. No live train times are included.",
  },
  {
    slug: "git-command-builder",
    title: "Git command builder for offline work",
    summary:
      "Build a branch, worktree or bundle command for a trip and inspect the exact command before running it.",
    guide: "git-workflow-travel",
    example:
      "Enter trip-notes and select Worktree to prepare a sibling directory with a new branch based on HEAD. Run git status first.",
    method:
      "Run the command yourself inside a repository with at least one commit. Choose a fresh name and an unused path. Bundles include committed history across all refs, including private history. Keep the file local and verify with git bundle verify.",
  },
  {
    slug: "offline-development-checklist",
    title: "Offline development checklist",
    summary:
      "Check dependencies, documentation, local fixtures and recovery before coding without Wi-Fi.",
    guide: "two-day-offline-coding-plan",
    example:
      "Disconnect after installing packages. Open a new terminal and run the tests. If a fixture calls a remote service, leave that check open until the local run passes.",
    method:
      "Tick only steps you actually verified. Download your remaining checks as a text file before leaving. Reloading starts a fresh session.",
  },
  {
    slug: "country-code-finder",
    title: "Country and calling code finder",
    summary:
      "Search CountryKit by country name, ISO alpha-2, alpha-3 or telephone prefix and compare shared codes.",
    guide: "countrykit-offline-sqlite",
    example:
      "Enter +1 and compare Canada with the United States. Search IND for India and check the two-letter value IN and calling code +91.",
    method:
      "Use the two-letter code as a selection key. A dialing prefix can match several countries or territories. This directory is a lookup aid and does not validate telephone numbers.",
  },
  {
    slug: "coding-readiness-planner",
    title: "Travel coding readiness planner",
    guide: "two-day-offline-coding-plan",
    summary:
      "Score your preparations for working away from Wi-Fi and see exactly which checks remain.",
    example:
      "Select four of six checks for a 67% rehearsal score. A missing backup still deserves attention even at 83%.",
    method:
      "Each completed check has equal weight. Repeat the rehearsal on the device you plan to carry. The score measures checklist completion only.",
  },
  {
    slug: "mobile-data-calculator",
    title: "Mobile data usage calculator",
    guide: "portable-development-environment",
    summary:
      "Budget hotspot data for meetings, repository pulls and everyday browsing over a trip.",
    example:
      "One hour at 600 MB plus 400 MB of transfers uses 1 GB a day. A week uses 7 GB.",
    method:
      "Use the combined upload and download shown on your device. Divide total MB by 1,000. Check for system updates and cloud photo sync separately.",
  },
  {
    slug: "power-bank-calculator",
    title: "Power bank laptop calculator",
    guide: "camping-laptop-battery-test",
    summary:
      "Estimate delivered watt-hours, equivalent laptop charges and extra coding time from a power bank.",
    example:
      "20,000 mAh at 3.7 V stores 74 Wh. At 80% efficiency that delivers 59.2 Wh.",
    method:
      "Use the cell voltage printed on the pack. Multiply amp-hours by voltage and efficiency. Check USB power delivery and cable compatibility separately.",
  },
  {
    slug: "commuter-coding-planner",
    title: "Commuter coding session planner",
    guide: "commuter-coding-exercise",
    summary:
      "Split a train ride into setup, a focused coding task, a verification step and a clean handoff.",
    example:
      "For a 30 minute ride with five minutes reserved, use three to start, seventeen to code and five to test.",
    method:
      "Reserve arrival time first. Keep a small runnable change for the remaining window. If time is tight, review a diff instead.",
  },
  {
    slug: "npm-dependency-analyzer",
    title: "Offline npm dependency analyzer",
    guide: "npm-ci-before-travel",
    summary:
      "Inspect a package-lock.json for direct dependencies, nested installations and packages with install scripts.",
    example:
      "Try the example with one direct package and a nested dependency. Replace it with a small v2 or v3 lockfile.",
    method:
      "The tree follows installation directories. Hoisted packages can be shared. Only an isolated offline install can prove the cache contains every artifact.",
  },
  {
    slug: "android-usb-debugging",
    title: "Android USB debugging assistant",
    guide: "android-debugging-backpack",
    summary:
      "Follow a device diagnosis from USB detection through adb authorization and Android Studio configuration.",
    example:
      "Choose unauthorized to review the phone prompt. A device listed as online calls for an IDE check instead.",
    method:
      "Start with adb devices -l on your own development machine. Recheck after each change and authorize only a computer you trust.",
  },
  {
    slug: "meeting-overlap-finder",
    title: "Remote team meeting overlap finder",
    guide: "commuter-coding-exercise",
    summary:
      "Find shared working hours in three time zones for a chosen UTC date, including daylight saving changes.",
    example:
      "Compare India, London and Tokyo. Then replace Tokyo with New York and see how many shared slots remain.",
    method:
      "Scan one UTC day in 30 minute intervals. Both ends of each slot must fit the selected local hours. Verify local dates and holidays before booking.",
  },
  {
    slug: "offline-environment-generator",
    title: "Offline development environment generator",
    guide: "portable-development-environment",
    summary:
      "Generate a preparation and verification checklist for Node.js, Flutter, Python or .NET before a trip.",
    example:
      "Select Flutter to include SDK checks, package resolution and a device rehearsal before disconnecting.",
    method:
      "Run connected steps in a clean copy first. Keep the lockfile and local fixtures. Rehearse with networking disabled before relying on the setup.",
  },
  {
    slug: "workation-comparison",
    title: "Workation location cost comparison",
    guide: "travel-expense-tracker",
    summary:
      "Compare two remote work bases using your own travel fares, room prices and daily workspace costs.",
    example:
      "A ₹2,000 difference in fares disappears after ten nights if the cheaper destination saves ₹200 per night.",
    method:
      "Multiply nightly accommodation and daily costs by the same number of periods, then add return fares. Use the same currency for both options.",
  },
  {
    slug: "motorcycle-trip-calculator",
    title: "Motorcycle fuel and trip cost calculator",
    guide: "pangi-motorcycle-photo-essay",
    summary:
      "Estimate fuel stops, litres, fuel cost and total road expenses using your own motorcycle mileage.",
    example:
      "At 30 km per litre, a 600 km route uses 20 litres before detours. At ₹100 per litre that costs ₹2,000.",
    method:
      "Enter the full distance, including return legs. Stops assume a full start and your chosen usable range. Verify fuel availability separately.",
  },
  {
    slug: "csv-to-json",
    title: "CSV to JSON converter",
    guide: "csv-sqlite-travel-data",
    summary:
      "Turn a CSV table into a JSON array locally while keeping leading zeros and quoted commas intact.",
    example:
      "Use a quoted city name with a comma and a code like 004. Both values remain strings in the output.",
    method:
      "The first row supplies unique field names. Quote any field containing the delimiter. Fix inconsistent row lengths before importing.",
  },
  {
    slug: "json-to-typescript",
    title: "JSON to TypeScript interface generator",
    guide: "offline-mobile-trip-notes",
    summary:
      "Infer TypeScript fields from sample JSON, including nested objects, null values and mixed arrays.",
    example:
      "Try two trip records with different keys and inspect the union of their observed shapes.",
    method:
      "The generator describes this sample only. Review optional values, identifiers and dates against the API contract.",
  },
  {
    slug: "cron-expression-builder",
    title: "Cron expression builder",
    guide: "offline-devops-ci",
    summary:
      "Build a five-field schedule for a daily, weekly or monthly development task and preview upcoming runs in UTC.",
    example:
      "Pick Monday at 08:15 for a weekly backup reminder. Compare the next three UTC dates.",
    method:
      "The fields represent minute, hour, day of month, month and weekday. Confirm your scheduler runs in UTC and supports standard five-field syntax.",
  },
  {
    slug: "unix-timestamp-converter",
    title: "Unix timestamp converter",
    guide: "offline-first-travel-app",
    summary:
      "Convert Unix seconds or milliseconds to UTC and generate a timestamp from a calendar input.",
    example:
      "Enter zero seconds to see 1 January 1970 at midnight UTC. Try 1000 milliseconds for one second later.",
    method:
      "Seconds and milliseconds differ by a factor of 1,000. Specify the unit explicitly and check the UTC date before saving a migration.",
  },
  {
    slug: "sql-formatter",
    title: "SQL formatter for SQLite and MySQL",
    guide: "sqlite-backup-recovery",
    summary:
      "Format SQL locally with dialect selection, indentation and readable keyword casing.",
    example:
      "Paste a join between trips and stops, then compare SQLite and MySQL formatting.",
    method:
      "The formatter rearranges text without connecting to a database. Review dialect-specific expressions and use your database tests to check behavior.",
  },
  {
    slug: "markdown-preview",
    title: "Markdown live preview",
    guide: "building-nomad-programmer",
    summary:
      "Preview headings, lists, tables and fenced code in Markdown with remote images disabled.",
    example:
      "Write a trip note with a packing list and a short code block. Try a table for route distances.",
    method:
      "Raw HTML and external media are disabled here. MDX components require the site build and are outside this preview.",
  },
  {
    slug: "docker-compose-generator",
    title: "Docker Compose generator",
    guide: "docker-offline-development",
    summary:
      "Build a local Compose file for a container image with port mapping and optional persistent storage.",
    example:
      "Expose nginx on localhost port 8080 and map it to container port 80. Check the output with docker compose config.",
    method:
      "Use an image you trust and pin its version. The optional named volume mounts at /data. Confirm the application actually uses that path.",
  },
  {
    slug: "gitignore-generator",
    title: "Gitignore generator",
    guide: "git-workflow-travel",
    summary:
      "Combine ignore rules for a development stack, editor and operating system in one downloadable file.",
    example:
      "Select Node.js and VS Code. Check a proposed rule with git check-ignore -v node_modules/example.js.",
    method:
      "Merge with existing rules. Ignore patterns affect untracked files. Review previously tracked files separately and keep the project lockfile.",
  },
  {
    slug: "csv-validator",
    title: "CSV data quality checker",
    guide: "csv-sqlite-travel-data",
    summary:
      "Detect duplicate keys, missing fields and uneven rows before importing a travel dataset.",
    example:
      "Use two records with the same station code. Compare the duplicate warning with a record missing its city.",
    method:
      "The first column is the key. Checks use trimmed case-sensitive values and count logical records, including quoted multiline fields.",
  },
  {
    slug: "download-time-calculator",
    title: "Internet download time calculator",
    guide: "npm-ci-before-travel",
    summary:
      "Estimate how long a dependency cache, SDK or offline map download will take on a limited connection.",
    example:
      "A 1 GB download at 10 Mbps takes 800 seconds before overhead. Set efficiency to 80% for 1,000 seconds.",
    method:
      "Divide decimal gigabytes multiplied by 8,000 by effective megabits per second. Retries and connection drops can extend the estimate.",
  },
  {
    slug: "trip-lab",
    title: "Trip Lab: Plan Power, Data and Costs for a Coding Trip",
    guide: "two-day-offline-coding-plan",
    summary:
      "Plan a coding trip around power, connectivity, luggage and cost. Take a printable offline plan with you.",
    example:
      "Start with a three-day ride. Lower the data allowance or add a build to your daily workload and check which resources run short.",
    method:
      "Each day starts with a full laptop. The battery estimate holds back 20%. Data, weight and cost use your inputs. The readiness meter counts four resource checks and four preparation tasks.",
  },
  {
    slug: "offline-development-simulator",
    title: "Offline development simulator",
    guide: "portable-development-environment",
    summary:
      "Rehearse losing Wi-Fi mid-build. Cache dependencies, run tests and queue changes until the connection returns.",
    example:
      "Disconnect before preparing. Try running tests, then reconnect and cache the project.",
    method:
      "A local state machine models the network. It never changes your actual connection or runs shell commands.",
  },
  {
    slug: "packing-optimizer",
    title: "Developer backpack packing optimizer",
    guide: "lightweight-programming-kit",
    summary:
      "Choose a laptop kit under a weight cap while keeping your highest priority accessories.",
    example:
      "Lower the limit to 2.6 kg. Compare a second display with a charger and headset.",
    method:
      "Every combination of optional items is scored by priority. Ties favor a lighter bag. Replace example grams with scale readings.",
  },
  {
    slug: "api-response-visualizer",
    title: "API response visualizer",
    guide: "offline-web-app",
    summary:
      "Trace a simulated HTTP request from a local client to a server and inspect response headers, timing and JSON.",
    example:
      "Compare a successful response with a rate limit. Check the retry header before resending.",
    method:
      "The delay and HTTP responses are examples. All payloads stay in your browser. No remote request is sent.",
  },
  {
    slug: "git-branch-visualizer",
    title: "Git branch visualizer",
    guide: "git-workflow-travel",
    summary:
      "Draw a commit graph as you switch branches, make commits and merge a feature into main.",
    example:
      "Commit on feature, switch to main, commit again and merge. Trace the two parents.",
    method:
      "A teaching model of two branches and explicit merge commits. It skips file conflicts and never edits your repository.",
  },
  {
    slug: "sql-playground",
    title: "SQLite query playground",
    guide: "sqlite-backup-recovery",
    summary:
      "Run read-only SQL on a sample travel database. Explore routes, filter expenses and group results in your browser.",
    example:
      "Try SELECT city, km FROM legs ORDER BY km DESC and compare it with the grouped totals.",
    method:
      "SQLite runs in a separate browser worker on fresh sample rows. One SELECT per run, up to 100 displayed rows.",
  },
  {
    slug: "regex-playground",
    title: "JavaScript regex playground",
    guide: "offline-travel-gallery",
    summary:
      "Test regular expressions against filenames or text with highlighted matches and character offsets.",
    example:
      "Match four-digit years in two photo names. Remove the global flag to see the first match only.",
    method:
      "Uses JavaScript regular expressions in a time-limited worker. Positions are zero-based UTF-16 offsets. Up to 200 matches.",
  },
  {
    slug: "json-tree-explorer",
    title: "JSON tree explorer",
    guide: "nextjs-travel-dashboard",
    summary:
      "Expand a JSON response by key and array index to trace a value from its root.",
    example:
      "Expand stops, then open its first element to check the station name.",
    method:
      "Native JSON parsing with lazy branches. Use strings for long numeric IDs. The tree accepts up to 32,000 characters.",
  },
  {
    slug: "internet-speed-calculator",
    title: "Internet speed requirements calculator",
    guide: "two-day-offline-coding-plan",
    summary:
      "Estimate upload and download speeds for calls, syncing and large builds sharing one connection.",
    example:
      "A 300 MB file over ten minutes needs 4 Mbps before calls or headroom.",
    method:
      "Decimal MB times eight divided by seconds gives Mbps. Calls use the entered rate in both directions. Latency and loss still matter.",
  },
  {
    slug: "motorcycle-fuel-range",
    title: "Motorcycle fuel range calculator",
    guide: "motorcycle-laptop-packing",
    summary:
      "Estimate fuel range, reserve and minimum refill stops for a motorcycle journey using your measured mileage.",
    example:
      "With 12 litres, a 2 litre reserve and 30 km/L, plan around 300 km between fills.",
    method:
      "Assumes a full tank at departure, equal mileage and full refills. Dots mark up to 12 theoretical refills. Verify actual fuel stops and terrain independently.",
  },
  {
    slug: "nomad-destination-comparator",
    title: "Digital nomad destination comparison",
    guide: "travel-expense-tracker",
    summary:
      "Compare two places using your own rent, measured internet speed and hours of overlap with your team.",
    example:
      "Give one stay cheaper rent and the other more shared hours. Increase the weight of working time.",
    method:
      "Costs score relative to the cheaper stay. Speed and hours score relative to the higher reading. Equal inputs tie. Starting figures are fictional.",
  },
  ...extraTools,
];
