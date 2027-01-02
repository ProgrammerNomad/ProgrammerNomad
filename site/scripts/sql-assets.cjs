const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "../node_modules/sql.js");
const dest = path.join(__dirname, "../public/tools");
fs.mkdirSync(dest, { recursive: true });
for (const file of ["sql-wasm-browser.js", "sql-wasm-browser.wasm"])
  fs.copyFileSync(path.join(root, "dist", file), path.join(dest, file));
fs.copyFileSync(
  path.join(root, "LICENSE"),
  path.join(dest, "sql-js-LICENSE.txt"),
);
