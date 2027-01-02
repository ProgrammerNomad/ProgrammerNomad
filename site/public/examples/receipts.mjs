import { DatabaseSync } from "node:sqlite";
import assert from "node:assert/strict";
const db = new DatabaseSync(":memory:");
db.exec(`CREATE TABLE receipts (
  trip TEXT NOT NULL, id TEXT NOT NULL,
  paise INTEGER NOT NULL CHECK (paise > 0),
  PRIMARY KEY (trip,id)
) STRICT`);
const save = db.prepare(`INSERT INTO receipts VALUES (?, ?, ?)
  ON CONFLICT(trip,id) DO NOTHING`);
for (const [id, value] of [
  ["room", 90000],
  ["meal", 36000],
  ["bus", 14000],
  ["bus", 14000],
]) {
  save.run("dwarka", id, value);
}
const row = db
  .prepare("SELECT count(*) n, sum(paise) total FROM receipts WHERE trip=?")
  .get("dwarka");
assert.equal(row.n, 3);
assert.equal(row.total, 140000);
console.log("Remaining INR", (160000 - row.total) / 100);
db.close();
