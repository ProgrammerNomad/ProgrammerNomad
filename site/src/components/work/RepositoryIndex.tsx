"use client";

import { useState } from "react";
import type records from "../../../content/github-repos.json";

type Repository = (typeof records)[number] & { slug: string };
export function RepositoryIndex({ repos }: { repos: Repository[] }) {
  const languages = [
    ...new Set(repos.map((r) => r.language).filter(Boolean)),
  ].sort();
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const matches = repos.filter(
    (r) =>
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
        Original public projects
      </h2>
      <p className="mt-4 mb-6 max-w-prose text-paper/80">
        Select a project to read its notes or open the source directly on
        GitHub.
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
          }}
        >
          Clear filters
        </button>
      )}
      <ul className="grid gap-x-10 md:grid-cols-2">
        {matches.map((r) => (
          <li key={r.name} className="border-t border-paper/20 min-w-0">
            <a
              href={"/work/" + r.slug}
              className="group block pt-6 pb-2 [overflow-wrap:anywhere]"
            >
              <span className="atlas-meta">
                {[r.language, r.license || "License unconfirmed"]
                  .filter(Boolean)
                  .join(" / ")}
              </span>
              <strong className="block mt-2 text-xl font-display group-hover:text-lime">
                {r.name} →
              </strong>
              {r.description && (
                <span className="block text-sm mt-2 leading-relaxed text-paper/75">
                  {r.description}
                </span>
              )}
            </a>
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={"View " + r.name + " on GitHub"}
              className="inline-block py-3 mb-2 text-lime text-xs font-mono hover:underline"
            >
              GitHub ↗
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
