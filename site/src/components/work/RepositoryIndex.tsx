"use client";

import { useState } from "react";
import repos from "../../../content/github-repos.json";

const views = ["All", "Originals", "Forks"] as const;
const languages = [
  ...new Set(repos.map((repo) => repo.language).filter(Boolean)),
].sort();

export function RepositoryIndex() {
  const [query, setQuery] = useState("");
  const [view, setView] = useState<(typeof views)[number]>("All");
  const [language, setLanguage] = useState("");
  const matches = repos.filter(
    (r) =>
      (view === "All" || r.fork === (view === "Forks")) &&
      (!language || r.language === language) &&
      [r.name, r.description, r.language, r.license]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <section
      id="repositories"
      className="scroll-mt-24 mt-20 border-t border-paper/20 pt-10"
    >
      <p className="atlas-meta">GitHub / ProgrammerNomad</p>
      <h2 className="font-display text-3xl md:text-5xl mt-4">
        Public repositories
      </h2>
      <p className="mt-4 mb-6 max-w-prose text-paper/80">
        Browse my original projects and forks. Each link opens the source on
        GitHub. Check the repository license before reusing code.
      </p>
      <div className="flex flex-wrap gap-3 items-center">
        <input
          type="search"
          className="atlas-input min-w-0 max-w-sm"
          aria-label="Search public repositories"
          placeholder="Search all repositories"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label="Repository language"
          className="border border-paper/30 p-3 bg-canvas text-paper"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="">All languages</option>
          {languages.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
        {views.map((v) => (
          <button
            key={v}
            type="button"
            className="filter-chip"
            aria-pressed={view === v}
            onClick={() => setView(v)}
          >
            {v}
          </button>
        ))}
      </div>
      <p role="status" className="atlas-meta my-6">
        {matches.length} of {repos.length} repositories
      </p>
      {!matches.length && (
        <button
          className="atlas-button"
          onClick={() => {
            setQuery("");
            setLanguage("");
            setView("All");
          }}
        >
          Clear filters
        </button>
      )}
      <ul className="grid gap-x-10 md:grid-cols-2">
        {matches.map((r) => (
          <li key={r.name} className="border-t border-paper/20 min-w-0">
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block py-6 [overflow-wrap:anywhere]"
            >
              <span className="atlas-meta">
                {[
                  r.fork ? "Fork" : "Original",
                  r.language,
                  r.license || "License unconfirmed",
                ]
                  .filter(Boolean)
                  .join(" / ")}
              </span>
              <strong className="block mt-2 text-xl font-display group-hover:text-lime">
                {r.name} ↗
              </strong>
              {r.description && (
                <span className="block text-sm mt-2 leading-relaxed text-paper/75">
                  {r.description}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
