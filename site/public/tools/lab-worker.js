self.onmessage = async ({ data: { sql, pattern, flags, input } }) => {
  try {
    if (!sql) {
      if (!pattern) throw Error("Enter a pattern.");
      const regex = new RegExp(pattern, flags),
        hits = [];
      for (let m; (m = regex.exec(input));) {
        hits.push([m.index, m.index + m[0].length]);
        if (!regex.global || hits.length >= 200) break;
        if (!m[0])
          regex.lastIndex +=
            regex.unicode && input.codePointAt(regex.lastIndex) > 65535 ? 2 : 1;
      }
      postMessage({ hits });
      return;
    }
    const statement = pattern.trim().replace(/;$/, "");
    if (
      !/^select\b/i.test(statement) ||
      /;|\b(randomblob|zeroblob|printf|format|load_extension)\b/i.test(
        statement,
      )
    )
      throw Error("Use one SELECT query without large allocation functions.");
    importScripts("/tools/sql-wasm-browser.js");
    const SQL = await self.initSqlJs({ locateFile: (f) => "/tools/" + f });
    const db = new SQL.Database();
    db.run(
      "CREATE TABLE legs(city TEXT, km INTEGER,cost INTEGER);INSERT INTO legs VALUES ('Leh',12,300),('Leh',20,500),('Kullu',45,650);PRAGMA query_only=ON;",
    );
    const q = db.prepare(statement),
      rows = [q.getColumnNames()];
    while (rows.length <= 100 && q.step())
      rows.push(
        q.get().map((x) => (x === null ? "NULL" : String(x).slice(0, 500))),
      );
    q.free();
    db.close();
    postMessage({ rows });
  } catch (e) {
    postMessage({ error: e.message });
  }
};
