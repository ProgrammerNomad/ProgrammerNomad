export type Values = Record<string, string>;
type Fields = Record<string, string | number | string[]>;
export type Report = {
  text: string;
  bars?: [string, number][];
  progress?: number;
};
type Plan = {
  fields: Fields;
  checks?: string[];
  run: (v: Values, n: number[], done: string[]) => Report;
};
const money = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 2 });
const round = (v: number) => +v.toFixed(2);
const stack = {
  "Node.js": [
    "npm ci with the committed lockfile",
    "npm test and npm run build",
    "Use a local JSON fixture for the first API request",
  ],
  Flutter: [
    "flutter doctor and flutter pub get",
    "flutter test and a device launch",
    "Save a local route and test reopening it",
  ],
  Python: [
    "Create a virtual environment and install pinned requirements",
    "Run python -m unittest discover",
    "Keep a sample CSV for import tests",
  ],
  ".NET": [
    "dotnet restore",
    "dotnet build --no-restore and dotnet test --no-restore",
    "Bundle the trip log fixture and SDK documentation",
  ],
};
const stacks = Object.keys(stack);
const tasks = [
  "Local tests pass offline",
  "Backup opens on a second device",
  "Docs and fixtures saved",
  "Sync plan ready",
];
const pack = [
  ...tasks,
  "Power tested under load",
  "Fallback connection tested",
];
const progress = (done: string[], all: string[]) => ({
  progress: done.length / all.length,
  text:
    Math.round((100 * done.length) / all.length) +
    "% checked\n" +
    all.map((t) => (done.includes(t) ? "[x] " : "[ ] ") + t).join("\n"),
});
function positive(...values: number[]) {
  if (values.some((x) => x <= 0))
    throw Error("Use positive values for rates, durations and capacities.");
}
function integer(...values: number[]) {
  if (!values.every(Number.isInteger))
    throw Error("Use whole numbers for days, minutes and clock fields.");
}
function efficiency(x: number) {
  if (x <= 0 || x > 100)
    throw Error("Efficiency must be above zero and at most 100%.");
}
const zones = [
  "Asia/Kolkata",
  "Europe/London",
  "Asia/Tokyo",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/Berlin",
  "Australia/Sydney",
  "Asia/Kathmandu",
  "Asia/Dubai",
  "Asia/Singapore",
  "UTC",
];
const defaultDay = "2027-01-15";
function utcDay(day: string) {
  const date = Date.parse(day + "T00:00Z");
  if (!Number.isFinite(date) || !/^\d{4}-/.test(day))
    throw Error("Choose a date with a four digit year.");
  return date;
}
const symbols = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
export const planners: Record<string, Plan> = {
  "trip-lab": {
    fields: {
      "Trip days": 3,
      Stack: stacks,
      Connection: ["Mobile hotspot", "Wi-Fi with hotspot backup", "Offline"],
      "Battery (Wh)": 60,
      "Average load (W)": 15,
      "Hours coding daily": 3,
      "Data per day (MB)": 600,
      "Total data (GB)": 2,
      "Packed (kg)": 6,
      "Bag limit (kg)": 7,
      "Daily spend (INR)": 1800,
      "Return travel (INR)": 3000,
      "Total budget (INR)": 9000,
    },
    checks: tasks,
    run: (
      v,
      [days, wh, w, h, mb, data, kg, max, daily, fare, budget],
      done,
    ) => {
      integer(days);
      positive(days, wh, w, h, max);
      if (h > 24) throw Error("A day has 24 hours. Reduce daily coding time.");
      const hours = (0.8 * wh) / w,
        gb = (days * mb) / 1000,
        cost = days * daily + fare,
        tests = [
          hours >= h,
          gb <= (v.Connection === "Offline" ? 0 : data),
          kg <= max,
          cost <= budget,
        ],
        count = tests.filter(Boolean).length + done.length;
      const hints = [
        "Reduce build time or plan a recharge",
        v.Connection === "Offline"
          ? "Cache all downloads before departure and set daily mobile usage to zero"
          : "Schedule downloads before leaving",
        "Remove nonessential items",
        "Recheck fares and accommodation",
      ];
      const stackTasks = stack[v.Stack as keyof typeof stack];
      return {
        progress: count / 8,
        bars: [
          ["Power", 100 * Math.min(1, hours / h)],
          [
            "Data",
            gb
              ? 100 * Math.min(1, (v.Connection === "Offline" ? 0 : data) / gb)
              : 100,
          ],
          ["Bag", kg ? 100 * Math.min(1, max / kg) : 100],
          ["Budget", cost ? 100 * Math.min(1, budget / cost) : 100],
        ],
        text: [
          days + " days / " + v.Stack + " · " + count + " of 8 checks passed",
          round(hours) +
            " h available daily · " +
            round(hours * days) +
            " h across trip",
          round(gb) + " GB required · " + kg + " kg packed",
          v.Connection +
            " / " +
            (v.Connection === "Offline" ? 0 : data) +
            " GB available",
          money(cost) +
            " estimated · " +
            money(Math.abs(budget - cost)) +
            (cost <= budget ? " remaining" : " over budget"),
          ...hints.filter((_, i) => !tests[i]),
          "Packing check: laptop, charger, adapters, backup drive and cables.",
          "Save tickets, maps and a local copy of the itinerary.",
          "",
          "Before departure",
          stackTasks[0],
          "Offline rehearsal",
          ...stackTasks.slice(1),
          progress(done, tasks).text.split("\n").slice(1).join("\n"),
        ].join("\n"),
      };
    },
  },
  "coding-readiness-planner": {
    fields: {},
    checks: pack,
    run: (_, n, d) => progress(d, pack),
  },
  "mobile-data-calculator": {
    fields: {
      Days: 7,
      "Daily calls (hours)": 1,
      "Call rate (MB/h)": 600,
      "Downloads (MB/day)": 300,
      "Browsing (MB/day)": 100,
    },
    run: (_, [d, h, r, a, b]) => {
      integer(d);
      positive(d);
      if (h > 24) throw Error("Choose up to 24 call hours.");
      return {
        text: round((d * (h * r + a + b)) / 1000) + " GB for " + d + " days",
        bars: [
          ["Calls (MB)", d * h * r],
          ["Downloads (MB)", d * a],
          ["Browsing (MB)", d * b],
        ],
      };
    },
  },
  "power-bank-calculator": {
    fields: {
      "Capacity (mAh)": 20000,
      "Cell voltage (V)": 3.7,
      "Efficiency (%)": 80,
      "Laptop (Wh)": 60,
      "Draw (W)": 12,
    },
    run: (_, [m, v, e, c, w]) => {
      positive(m, v, c, w);
      efficiency(e);
      const raw = (m * v) / 1000,
        x = (raw * e) / 100;
      return {
        text:
          round(x) +
          " Wh delivered · " +
          round(x / c) +
          " charges · " +
          round(x / w) +
          " extra hours",
        bars: [
          ["Stored Wh", raw],
          ["Delivered Wh", x],
          ["Lost Wh", raw - x],
        ],
      };
    },
  },
  "commuter-coding-planner": {
    fields: {
      "Ride (minutes)": 30,
      "Arrival reserve (minutes)": 5,
      Task: ["Fix one test", "Review a diff", "Write documentation"],
    },
    run: (v, [t, r]) => {
      integer(t, r);
      positive(t);
      const left = t - r;
      if (left < 10)
        return {
          text: "Too short for a coding session. Review a diff after arrival.",
        };
      return {
        text:
          "00:00 / Open local files\nMinute 3 / " +
          v.Task +
          " for " +
          (left - 8) +
          " minutes\nMinute " +
          (left - 5) +
          " / Test and save\nMinute " +
          left +
          " / Pack up",
        bars: [
          ["Setup", 3],
          ["Focus", left - 8],
          ["Verify", 5],
          ["Arrival", r],
        ],
      };
    },
  },
  "android-usb-debugging": {
    fields: {
      "adb devices result": ["No device", "unauthorized", "offline", "device"],
      "USB file transfer": ["Unavailable", "Working"],
    },
    run: (v) => ({
      text:
        "adb devices -l\n" +
        (
          {
            "No device":
              v["USB file transfer"] === "Working"
                ? "Confirm USB debugging in Developer options and check the host USB driver or device permissions."
                : "Try a known data cable and a direct USB port. Check file transfer before changing the IDE.",
            unauthorized:
              "Unlock the phone. Verify the prompt belongs to this computer before approving USB debugging.",
            offline:
              "Reconnect the device. After other debugging sessions finish, run adb kill-server then adb start-server.",
            device:
              "Device connected. Compare the SDK path in Android Studio with the terminal platform tools.",
          } as Values
        )[v["adb devices result"]] +
        "\nRepeat adb devices -l to verify.",
    }),
  },
  "meeting-overlap-finder": {
    fields: {
      "UTC date": defaultDay,
      "City A": zones,
      "City B": [zones[1], ...zones.filter((z) => z !== zones[1])],
      "City C": [zones[2], ...zones.filter((z) => z !== zones[2])],
      "Start hour": 9,
      "End hour": 18,
    },
    run: (v, [start, end]) => {
      integer(start, end);
      if (start >= end || end > 24)
        throw Error("Choose increasing local hours between 0 and 24.");
      const date = utcDay(v["UTC date"]),
        cities = [v["City A"], v["City B"], v["City C"]];
      const formats = cities.map(
        (timeZone) =>
          new Intl.DateTimeFormat("en-GB", {
            timeZone,
            hourCycle: "h23",
            hour: "2-digit",
            minute: "2-digit",
          }),
      );
      const slots = Array.from(
        { length: 48 },
        (_, i) => date + i * 1800000,
      ).filter((t) =>
        formats.every((f) =>
          [t, t + 1799999].every((n) => {
            const hour = Number(f.format(n).slice(0, 2));
            return hour >= start && hour < end;
          }),
        ),
      );
      return {
        text:
          slots.length +
          " shared half-hour slots\nUTC / " +
          cities.join(" / ") +
          "\n" +
          slots
            .map((t) =>
              [
                new Date(t).toISOString().slice(11, 16),
                ...formats.map((f) => f.format(t)),
              ].join("  "),
            )
            .join("\n"),
        progress: slots.length / 48,
      };
    },
  },
  "offline-environment-generator": {
    fields: { Stack: stacks, Storage: ["SQLite", "Local files", "Mock API"] },
    run: (v) => {
      const [a, b, c] = stack[v.Stack as keyof typeof stack];
      return {
        text:
          v.Stack +
          " / " +
          v.Storage +
          "\n[ ] Connected: " +
          a +
          "\n[ ] Prepare " +
          v.Storage +
          " test data\n[ ] Disable networking\n[ ] " +
          b +
          "\n[ ] " +
          c +
          "\n[ ] Restart and repeat without a network",
      };
    },
  },
  "workation-comparison": {
    fields: {
      Nights: 7,
      "A fare": 4000,
      "A nightly": 1500,
      "A daily": 400,
      "B fare": 2000,
      "B nightly": 1700,
      "B daily": 400,
    },
    run: (_, [n, a, b, c, d, e, f]) => {
      positive(n);
      integer(n);
      const x = a + n * (b + c),
        y = d + n * (e + f);
      return {
        text:
          "A " +
          money(x) +
          " / B " +
          money(y) +
          "\n" +
          (x === y
            ? "Equal costs"
            : (x < y ? "A" : "B") + " saves " + money(Math.abs(x - y))),
        bars: [
          ["A (INR)", x],
          ["B (INR)", y],
        ],
      };
    },
  },
  "motorcycle-trip-calculator": {
    fields: {
      "Route (km)": 600,
      "Mileage (km/L)": 30,
      "Fuel (INR/L)": 100,
      "Usable range (km)": 250,
      "Other costs (INR)": 800,
    },
    run: (_, [d, m, r, k, o]) => {
      positive(d, m, k);
      const f = (d / m) * r;
      return {
        text:
          round(d / m) +
          " L · " +
          (Math.ceil(d / k) - 1) +
          " planned refuels\n" +
          money(f) +
          " fuel · " +
          money(f + o) +
          " total",
        bars: [
          ["Fuel (INR)", f],
          ["Other (INR)", o],
        ],
      };
    },
  },
  "download-time-calculator": {
    fields: {
      "Download (GB)": 1,
      "Connection (Mbps)": 10,
      "Efficiency (%)": 80,
    },
    run: (_, [g, s, e]) => {
      positive(g, s);
      efficiency(e);
      const t = Math.ceil((((g * 8000) / s) * 100) / e);
      return {
        text:
          t +
          " seconds · " +
          Math.floor(t / 3600) +
          "h " +
          Math.floor((t / 60) % 60) +
          "m " +
          (t % 60) +
          "s",
        bars: [
          ["Ideal seconds", (g * 8000) / s],
          ["Estimated seconds", t],
        ],
      };
    },
  },
  "cron-expression-builder": {
    fields: {
      Frequency: ["Weekly", "Daily", "Monthly"],
      Weekday: [...symbols.slice(1), symbols[0]],
      "Day of month": 1,
      Hour: 8,
      Minute: 15,
      "UTC date": defaultDay,
    },
    run: (v, [d, h, m]) => {
      integer(d, h, m);
      if (d < 1 || d > 31 || h > 23 || m > 59)
        throw Error("Choose day 1 to 31, hour 0 to 23 and minute 0 to 59.");
      const monthly = v.Frequency === "Monthly",
        weekly = v.Frequency === "Weekly",
        day = symbols.indexOf(v.Weekday),
        runs: string[] = [];
      let t = utcDay(v["UTC date"]) + h * 3600000 + m * 60000;
      for (let i = 0; i < 190 && runs.length < 3; i++, t += 86400000) {
        const x = new Date(t);
        if (
          (!monthly || x.getUTCDate() === d) &&
          (!weekly || x.getUTCDay() === day)
        )
          runs.push(x.toISOString());
      }
      return {
        text:
          [m, h, monthly ? d : "*", "*", weekly ? day : "*"].join(" ") +
          "\n\n" +
          runs.join("\n"),
      };
    },
  },
  "unix-timestamp-converter": {
    fields: {
      Direction: ["Timestamp to UTC", "UTC to timestamp"],
      Unit: ["Seconds", "Milliseconds"],
      Timestamp: "1700000000",
      "UTC time": "2027-01-15T09:00",
    },
    run: (v) => {
      const factor = v.Unit === "Seconds" ? 1000 : 1;
      if (v.Direction === "UTC to timestamp") {
        const n = Date.parse(v["UTC time"] + "Z");
        if (!Number.isFinite(n)) throw Error("Choose a valid time.");
        return { text: String(n / factor) + " " + v.Unit };
      }
      if (!/^-?\d+$/.test(v.Timestamp.trim()))
        throw Error("Use an integer timestamp.");
      return { text: new Date(Number(v.Timestamp) * factor).toISOString() };
    },
  },
  "docker-compose-generator": {
    fields: {
      Image: "nginx:alpine",
      "Host port": 8080,
      "Container port": 80,
      Storage: ["Temporary", "Named volume"],
    },
    run: (v, [h, c]) => {
      integer(h, c);
      positive(h, c);
      if (
        Math.max(h, c) > 65535 ||
        !/^[a-z0-9][a-z0-9._-]*(\/[a-z0-9][a-z0-9._-]*)*(:[\w.-]+)?$/.test(
          v.Image,
        )
      )
        throw Error(
          "Check the image name and choose ports between 1 and 65535.",
        );
      return {
        text:
          'services:\n  app:\n    image: "' +
          v.Image +
          '"\n    ports:\n      - "127.0.0.1:' +
          h +
          ":" +
          c +
          '"' +
          (v.Storage === "Temporary"
            ? ""
            : "\n    volumes:\n      - appdata:/data\nvolumes:\n  appdata: {}"),
      };
    },
  },
  "gitignore-generator": {
    fields: {
      Stack: ["Node.js", "Python", "Flutter", ".NET"],
      Editor: ["VS Code", "JetBrains", "None"],
      System: ["macOS", "Windows", "Linux"],
    },
    run: (v) => ({
      text: [
        ".env",
        ".env.*",
        "!.env.example",
        (
          {
            "Node.js": "node_modules/\ndist/\n.next/",
            Python: ".venv/\n__pycache__/\n*.pyc",
            Flutter: ".dart_tool/\nbuild/",
            ".NET": "bin/\nobj/",
          } as Values
        )[v.Stack],
        v.Editor === "None"
          ? ""
          : v.Editor === "VS Code"
            ? ".vscode/"
            : ".idea/",
        v.System === "macOS"
          ? ".DS_Store"
          : v.System === "Windows"
            ? "Thumbs.db"
            : "*~",
      ]
        .filter(Boolean)
        .join("\n"),
    }),
  },
};
