import { useEffect, useState } from "react";
import { format } from "sql-formatter";
import { Result } from "./Utilities";
export default function Sql() {
  const [interactive, enable] = useState(false);
  useEffect(() => enable(true), []);
  const [sql, set] = useState(
      "select trips.id, stops.city from trips join stops on trips.id = stops.trip_id where trips.id = 7;",
    ),
    [language, choose] = useState<"sqlite" | "mysql">("sqlite");
  let text;
  let invalid = sql.length > 20000;
  try {
    text =
      sql.length > 20000
        ? "Use a query below 20,000 characters."
        : format(sql, { language, keywordCase: "upper", tabWidth: 2 });
  } catch {
    invalid = true;
    text = "Check the dialect and query syntax.";
  }
  return (
    <fieldset
      data-invalid={invalid}
      disabled={!interactive}
      style={{ minWidth: 0 }}
    >
      <label>
        SQL dialect
        <select
          value={language}
          onChange={(e) =>
            choose(e.target.value === "mysql" ? "mysql" : "sqlite")
          }
        >
          <option value="sqlite">SQLite</option>
          <option value="mysql">MySQL</option>
        </select>
      </label>
      <label>
        SQL input
        <textarea rows={6} value={sql} onChange={(e) => set(e.target.value)} />
      </label>
      <Result text={text} />
    </fieldset>
  );
}
