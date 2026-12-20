// Only use the anonymous owner listing. Never send a visitor or account token.
export async function fetchOriginals() {
  const projects = new Map();
  const signal = AbortSignal.timeout(12000);
  for (let page = 1; ; page++) {
    const url = new URL("https://api.github.com/users/ProgrammerNomad/repos");
    url.searchParams.set("type", "owner");
    url.searchParams.set("sort", "full_name");
    url.searchParams.set("per_page", "100");
    url.searchParams.set("page", String(page));
    const response = await fetch(url, {
      cache: "no-store",
      signal,
      redirect: "error",
    });
    if (!response.ok) throw new Error("GitHub returned " + response.status);
    const rows = await response.json();
    if (!Array.isArray(rows)) throw new Error("Invalid GitHub response");
    for (const repo of rows) {
      if (
        repo.private !== false ||
        repo.visibility !== "public" ||
        repo.owner?.login !== "ProgrammerNomad" ||
        repo.fork !== false ||
        !/^[\w.-]+$/.test(repo.name) ||
        repo.html_url !== "https://github.com/ProgrammerNomad/" + repo.name ||
        /(^|[._-])test([._-]|$)/i.test(repo.name)
      )
        continue;
      projects.set(repo.id, {
        name: repo.name,
        url: repo.html_url,
        description: repo.description?.trim() || "",
        language: repo.language || "",
        license:
          repo.license?.spdx_id === "NOASSERTION"
            ? ""
            : repo.license?.spdx_id || "",
        fork: false,
      });
    }
    if (rows.length < 100) break;
  }
  return [...projects.values()].sort((a, b) =>
    a.name.localeCompare(b.name, "en"),
  );
}
