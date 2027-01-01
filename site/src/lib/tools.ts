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
];
