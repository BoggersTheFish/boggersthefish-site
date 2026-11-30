"use client";
import { useState } from "react";
import { work } from "@/content/work";
import { WorkEntry } from "./Editorial";
export function WorkExplorer() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const shown = work.filter(
    (p) =>
      (category === "All" || category === p.category) &&
      `${p.title} ${p.summary} ${p.status}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="filters">
        <div className="filter-buttons" aria-label="Filter work by category">
          {["All", "Research", "Systems", "Creative engineering"].map((c) => (
            <button
              type="button"
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <label>
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a project…"
          />
        </label>
      </div>
      <p role="status" className="eyebrow mb-6">
        {shown.length} {shown.length === 1 ? "project" : "projects"}{category !== "All" ? ` / ${category}` : ""}
      </p>
      <div className="work-catalogue">
        {shown.map((p) => (
          <WorkEntry project={p} key={p.slug} />
        ))}
      </div>
      {!shown.length && (
        <div className="empty-state">
          <p>No projects match this search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
