export const extraTools = [
  {
    slug: "json-diff",
    title: "JSON diff checker",
    guide: "offline-first-travel-app",
    summary:
      "Compare two API snapshots by key, type and array position. Inspect additions, removals and changed values.",
    example: 'Change a distance from 45 to "45" to reveal a type change.',
    method:
      "Objects ignore key order. Array order matters. Paths use JSON Pointer escaping.",
    peer: "json-tree-explorer",
  },
  {
    slug: "json-to-csv",
    title: "JSON to CSV converter",
    guide: "csv-sqlite-travel-data",
    summary:
      "Turn a JSON array of objects into a downloadable spreadsheet with a live column preview.",
    example:
      "Add a second record with a new key. Missing fields become empty cells.",
    method:
      "Headers follow first appearance. Nested values remain JSON. Spreadsheet formula prefixes are escaped.",
    peer: "csv-to-json",
  },
  {
    slug: "markdown-table",
    title: "Markdown table generator",
    guide: "building-nomad-programmer",
    summary:
      "Write a pipe table for a README using editable cells, row controls and aligned headers.",
    example:
      "Add a stop and enter a pipe in the notes column to see the escape.",
    method:
      "The export uses GitHub-style header separators and escapes literal pipes and backslashes.",
    peer: "markdown-preview",
  },
  {
    slug: "cron-visualizer",
    title: "Cron schedule visualizer",
    guide: "offline-devops-ci",
    summary:
      "Plot five-field cron schedules in UTC and inspect the next runs from a chosen date.",
    example:
      "Use 30 8 * * 1-5 for weekday mornings. The weekend remains empty.",
    method:
      "Numeric lists, ranges and steps are supported. Restricted month-day and weekday fields use OR. Sunday is 0 or 7. Preview covers 42 days.",
    peer: "cron-expression-builder",
  },
  {
    slug: "css-grid-playground",
    title: "CSS Grid playground",
    guide: "nextjs-travel-dashboard",
    summary:
      "Design a responsive card grid with adjustable columns, spacing and spanning tiles. Copy the CSS.",
    example: "Drag the gap slider and expand the first tile across two tracks.",
    method:
      "Equal minmax tracks can shrink to zero. The first card span is capped at the column count.",
    peer: "flexbox-playground",
  },
  {
    slug: "flexbox-playground",
    title: "Flexbox playground",
    guide: "offline-travel-gallery",
    summary:
      "Explore row and column layouts, wrapping, alignment and spacing with a live CSS preview.",
    example:
      "Switch direction while keeping space-between and watch the main axis rotate.",
    method:
      "Justify distributes free space on the main axis. Align places items on the cross axis.",
    peer: "css-grid-playground",
  },
  {
    slug: "event-loop",
    title: "JavaScript event loop visualizer",
    guide: "offline-javascript-game",
    summary:
      "Step through synchronous logs, promise callbacks and timers. Compare the queue order with console output.",
    example:
      "Schedule a timer before a promise. Predict which callback logs first.",
    method:
      "This teaching model runs a fixed script with one zero-delay timer and a microtask checkpoint. It never executes pasted code.",
    peer: "api-response-visualizer",
  },
  {
    slug: "sql-joins",
    title: "SQL JOIN visualizer",
    guide: "sqlite-backup-recovery",
    summary:
      "Compare INNER, LEFT, RIGHT and FULL joins using two editable travel tables and highlighted matches.",
    example:
      "Change the booking key to 2. Compare an unmatched city with a repeated booking.",
    method:
      "Rows match by numeric ID. Unmatched sides show NULL. Repeated keys create multiple pairs.",
    peer: "sql-playground",
  },
  {
    slug: "merge-conflict",
    title: "Git merge conflict simulator",
    guide: "git-workflow-travel",
    summary:
      "Resolve a conflict between two branches, edit the merged file and inspect a simulated index.",
    example: "Keep the local route, add a remote stop and stage your result.",
    method:
      "The editor starts with standard conflict markers. Staging checks for unresolved markers and touches no repository.",
    peer: "git-branch-visualizer",
  },
  {
    slug: "http-status",
    title: "HTTP status code explorer",
    guide: "offline-web-app",
    summary:
      "Follow a sample request through success, redirects, client errors and server failures.",
    example:
      "Compare a 304 response with a 404 and decide whether to reuse a stored body.",
    method:
      "Each example shows a typical client decision. The browser sends no network requests.",
    peer: "api-response-visualizer",
  },
  {
    slug: "battery-benchmark",
    title: "Developer laptop battery benchmark",
    guide: "camping-laptop-battery-test",
    summary:
      "Record timed battery readings for editing and builds. Compare observed drain rates and export a session log.",
    example:
      "Enter two readings from a timed unplugged test. Save a second run under a different workload.",
    method:
      "Percentage points lost per hour equals charge drop times 60 divided by minutes. Full-charge runtime is a linear estimate.",
    peer: "laptop-battery-calculator",
  },
  {
    slug: "offline-score",
    title: "Offline development readiness score",
    guide: "portable-development-environment",
    summary:
      "Score a disconnected rehearsal from observed test outcomes and see which failures block a coding session.",
    example:
      "Mark build and test as passed but leave local fixtures unavailable. Inspect the remaining blockers.",
    method:
      "Each test carries the displayed weight. A high score can still include a blocking failure.",
    peer: "offline-development-simulator",
  },
  {
    slug: "ride-split",
    title: "Motorcycle trip expense splitter",
    guide: "travel-expense-tracker",
    summary:
      "Record what each rider paid and settle a shared trip in INR with a transfer list.",
    example:
      "Enter 900, 300 and 0 for three riders. The equal share is 400 each.",
    method:
      "Calculations use paise. Extra paise go to the first riders. Transfers settle equal shares without fees.",
    peer: "motorcycle-trip-calculator",
  },
  {
    slug: "road-stops",
    title: "Road trip stop planner",
    guide: "motorcycle-laptop-packing",
    summary:
      "Build a timed itinerary from distance, average speed and planned breaks, including overnight arrivals.",
    example:
      "Start at 23:00 and add three hours of riding to see the day change.",
    method:
      "The route is schematic. Breaks occur at the specified distance interval before arrival. Actual road conditions vary.",
    peer: "motorcycle-fuel-range",
  },
  {
    slug: "petrol-vs-electric",
    title: "Petrol vs electric trip cost",
    guide: "travel-expense-tracker",
    summary:
      "Compare the energy cost of a drive using mileage, electricity consumption and charging losses.",
    example: "Raise the charging tariff and watch the cost advantage change.",
    method:
      "Wall energy equals vehicle energy divided by charging efficiency. Tolls, ownership and parking are excluded.",
    peer: "motorcycle-trip-calculator",
  },
  {
    slug: "remote-data",
    title: "Remote work data planner",
    guide: "two-day-offline-coding-plan",
    summary:
      "Estimate data usage by calls, package downloads, repository sync and cloud backups.",
    example:
      "Move a photo backup off the hotspot and compare the remaining allowance.",
    method:
      "Use measured decimal megabytes per day. Call usage combines both directions. One-time downloads are added once.",
    peer: "mobile-data-calculator",
  },
  {
    slug: "photo-storage",
    title: "Travel photography storage calculator",
    guide: "offline-travel-gallery",
    summary:
      "Estimate storage for RAW photos, video clips and backup copies before leaving home.",
    example:
      "At 100 Mbps a minute of footage occupies about 750 MB. Compare two copies with three.",
    method:
      "Photo sizes use decimal MB. Video bitrate is megabits per second. Cards are counted for the original set.",
    peer: "travel-backpack-calculator",
  },
  {
    slug: "workation-month",
    title: "Monthly workation cost calculator",
    guide: "two-day-offline-coding-plan",
    summary:
      "Compare a monthly workation budget with daily spending, fixed rent and remote work overhead.",
    example:
      "Change the number of days without changing monthly rent. Inspect the daily average.",
    method:
      "Fixed costs apply once per stay. Food and transport scale by day. All entries use the same currency.",
    peer: "workation-comparison",
  },
  {
    slug: "world-meeting",
    title: "International meeting planner",
    guide: "commuter-coding-exercise",
    summary:
      "Compare local clocks across multiple time zones for a dated call and see who falls outside working hours.",
    example: "Choose an evening UTC call and check the date in Tokyo.",
    method:
      "The instant is entered in UTC. Browser time-zone rules convert dates and daylight saving offsets. The comparison window is 09:00 to 18:00 local time.",
    peer: "meeting-overlap-finder",
  },
  {
    slug: "luggage-balance",
    title: "Motorcycle luggage balance calculator",
    guide: "motorcycle-laptop-packing",
    summary:
      "Compare left and right pannier weights and model shifting part of a load between them.",
    example:
      "Try 7 kg on the left and 5 kg on the right. Move 1 kg and compare totals.",
    method:
      "The model assumes equal lever arms. Center weight contributes to total mass only. Consult the bike and rack manuals for loading limits.",
    peer: "packing-optimizer",
  },
];
