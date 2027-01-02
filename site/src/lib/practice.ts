export const practice = [
  {
    slug: "offline-workspace",
    title: "Offline workspace simulator",
    summary:
      "Disconnect a simulated development desk, prepare dependencies and fixtures, run a local test and queue a change for sync.",
    photo: "/images/writing/portable-development-environment.jpg",
    alt: "A portable development workspace",
    credit: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
    guide: "offline-development-workflow",
    tool: "offline-score",
    path: "offline-development",
    tryIt:
      "Disconnect first. A dependency cache and a test fixture solve different problems. Switch online, fetch one, then try the build again. A complete rehearsal ends with a local commit while disconnected.",
    lesson:
      "A passing test proves that this small example can run locally. A real rehearsal also needs the exact runtime, build tools and approved sample data. A queued change still needs review before it reaches a remote branch.",
  },
  {
    slug: "motorcycle-packing",
    title: "Motorcycle packing simulator",
    summary:
      "Move a developer kit between panniers and a centre bag. See the side weights, total mass and packing list change with each move.",
    photo: "/images/travel/pangi-lahaul-2026/01.jpg",
    alt: "A motorcycle trip in Pangi Valley",
    credit: "",
    guide: "motorcycle-laptop-packing",
    tool: "luggage-balance",
    path: "motorcycle-remote-work",
    tryIt:
      "Start with the sample kit. Move the laptop to the centre, then compare the difference between sides. Try removing a charger and see how the total changes. Copy your list before closing the page.",
    lesson:
      "Weights are examples for cargo only. The diagram ignores bag weight, mounting points, dimensions and handling. Check your motorcycle and luggage manuals separately. Equal totals alone cannot establish a safe setup.",
  },
  {
    slug: "javascript-interview",
    title: "JavaScript interview practice",
    summary:
      "Trace six JavaScript examples, predict their output and check the reasoning behind promises, closures, equality, arrays and object identity.",
    photo: "/images/writing/git-workflow-travel.jpg",
    alt: "A development workspace for a JavaScript exercise",
    credit: "https://images.unsplash.com/photo-1556075798-4825dfaaf498",
    guide: "offline-javascript-game",
    tool: "event-loop",
    path: "developer-open-source",
    tryIt:
      "Predict the result before running each example. Read the explanation even when your answer is correct. Then change a single operator in a local copy and explain what changed.",
    lesson:
      "These questions use standard JavaScript without network calls. The event loop example assumes a single script with an empty queue. The answer key is fixed and the page never evaluates text supplied by a visitor.",
  },
] as const;
