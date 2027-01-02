// Capability maps drawn only from the corresponding authored project MDX.
// These are not claims about production topology, deployment or performance.
export const projectDiagrams: Record<
  string,
  { label: string; detail: string }[]
> = {
  "json-auto-formatter": [
    { label: "Input", detail: "Try an object containing an empty array." },
    { label: "Format", detail: "Keep braces inside strings unchanged." },
    {
      label: "Verify",
      detail: "Parse again and compare keys and value types.",
    },
  ],
  "database-api-for-laravel": [
    { label: "Route", detail: "Find a read endpoint in the project routes." },
    { label: "Fixture", detail: "Use a disposable record, then an absent ID." },
    { label: "Response", detail: "Compare HTTP status and the JSON shape." },
  ],
  "date-and-time-range-picker": [
    { label: "Start", detail: "Choose 23:45 on day one." },
    { label: "End", detail: "Choose 00:15 on day two." },
    {
      label: "Check",
      detail: "The elapsed time is 30 minutes at a fixed offset.",
    },
  ],
  gitsyncwp: [
    {
      label: "Sample post",
      detail: "Record a disposable post and attachment.",
    },
    { label: "Snapshot", detail: "Compare database and media revisions." },
    { label: "Restore", detail: "Open the restored post and image together." },
  ],
  countrykit: [
    { label: "ISO record", detail: "Use CA as the saved country key." },
    { label: "Prefix index", detail: "Look up +1 and retain both CA and US." },
    {
      label: "Saved selection",
      detail: "Resolve CA after changing the list order.",
    },
  ],
  fynos: [
    { label: "Boot sector", detail: "Boot the test image in an emulator." },
    { label: "Kernel entry", detail: "Record when the kernel takes control." },
    {
      label: "Command shell",
      detail: "Confirm that a prompt accepts keyboard input.",
    },
  ],
  storefuse: [
    {
      label: "Store data",
      detail: "Inspect two product records with different price fields.",
    },
    {
      label: "Page model",
      detail: "Keep a missing sale price distinct from zero.",
    },
    {
      label: "Product cards",
      detail: "Compare the displayed price with the cart.",
    },
  ],
  "nomad-alarm": [
    {
      label: "GPS sample",
      detail: "Replay a location outside the selected radius.",
    },
    { label: "Radius check", detail: "Move inside the destination boundary." },
    {
      label: "Arrival alert",
      detail: "Check a repeated fix for duplicate notifications.",
    },
  ],
  quickmydump: [
    {
      label: "Source tables",
      detail: "Record the primary keys before export.",
    },
    {
      label: "Compressed dump",
      detail: "Keep the archive separate from the working database.",
    },
    {
      label: "Restore check",
      detail: "Compare ordered keys after restoring a test copy.",
    },
  ],
  "festive-scenes": [
    {
      label: "Calendar date",
      detail: "Check the configured date near midnight.",
    },
    {
      label: "Scene choice",
      detail: "Compare automatic selection with an explicit scene.",
    },
    {
      label: "Footer rendering",
      detail: "Inspect the footer with page effects turned off.",
    },
  ],
  laracorekit: [
    {
      label: "Module boundaries",
      detail:
        "A domain-driven folder layout establishes module boundaries for growing teams.",
    },
    {
      label: "Testing defaults",
      detail:
        "Testing defaults form part of the starter kit's application structure.",
    },
    {
      label: "CI-friendly layout",
      detail:
        "The project documents a CI-friendly layout and ADR-friendly conventions.",
    },
  ],
  likhaeditor: [
    {
      label: "Embed",
      detail: "An embeddable editor for blogs and internal tools.",
    },
    {
      label: "Edit",
      detail:
        "A self-hosted rich text editing interface built with TypeScript and a component architecture.",
    },
    {
      label: "Document model",
      detail:
        "An API-friendly document model without third-party document lock-in.",
    },
  ],
  dashpix: [
    {
      label: "System & sensors",
      detail:
        "Live system data and GPIO / sensor integrations provide the dashboard's inputs.",
    },
    {
      label: "Python",
      detail: "Python is the documented implementation language.",
    },
    {
      label: "Pi-friendly UI",
      detail:
        "A lightweight web UI presents metrics for homelab and field hardware demos.",
    },
  ],
  "indian-railway-station-search": [
    {
      label: "Name or code",
      detail: "Search starts with a railway station name or code.",
    },
    {
      label: "Next.js + TypeScript",
      detail:
        "The app uses the Next.js App Router and static-friendly data loading.",
    },
    {
      label: "Station search",
      detail:
        "The interface serves travelers and developers integrating rail data.",
    },
  ],
  "shiprocket-woo-shipping": [
    {
      label: "WooCommerce",
      detail:
        "WooCommerce orders are the starting point of the shipping workflow.",
    },
    {
      label: "PHP hooks",
      detail:
        "The plugin uses PHP and WooCommerce hooks to integrate the Shiprocket API.",
    },
    {
      label: "Labels & tracking",
      detail:
        "The authored project describes label generation and tracking for Indian e-commerce stacks.",
    },
  ],
};
