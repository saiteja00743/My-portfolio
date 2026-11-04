import { useState, useMemo } from "react";
import { projects } from "../data/projects";
import { MacWindowFrame } from "./MacWindowFrame";

const CATEGORIES = [
  "All",
  "AI & ML",
  "Full Stack",
  "Agency & Client",
  "Data & FinTech",
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      let matchesCategory = true;
      if (selectedCategory !== "All") {
        const text = (
          p.title +
          " " +
          p.description +
          " " +
          p.stack +
          " " +
          (p.tags?.join(" ") || "")
        ).toLowerCase();

        if (selectedCategory === "AI & ML") {
          matchesCategory =
            text.includes("ai") ||
            text.includes("ml") ||
            text.includes("deep learning") ||
            text.includes("voice") ||
            text.includes("vision") ||
            text.includes("model") ||
            text.includes("cnn");
        } else if (selectedCategory === "Full Stack") {
          matchesCategory =
            text.includes("full stack") ||
            text.includes("react") ||
            text.includes("next.js") ||
            text.includes("fastapi") ||
            text.includes("mern") ||
            text.includes("dashboard");
        } else if (selectedCategory === "Agency & Client") {
          matchesCategory =
            text.includes("agency") ||
            text.includes("startup") ||
            text.includes("client") ||
            text.includes("saas");
        } else if (selectedCategory === "Data & FinTech") {
          matchesCategory =
            text.includes("bitcoin") ||
            text.includes("fintech") ||
            text.includes("data") ||
            text.includes("analytics") ||
            text.includes("forecasting") ||
            text.includes("xgboost");
        }
      }

      let matchesSearch = true;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const searchables = (
          p.title +
          " " +
          p.description +
          " " +
          p.stack +
          " " +
          (p.tags?.join(" ") || "")
        ).toLowerCase();
        matchesSearch = searchables.includes(q);
      }

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-2">
      <MacWindowFrame
        title={`Work / Projects (${filteredProjects.length} Files)`}
        headerRight={
          <span className="font-retro text-[10px] text-black">
            {selectedCategory}
          </span>
        }
      >
        <div className="space-y-6">
          {/* Filter Bar & Search */}
          <div className="flex flex-col gap-4 border-b-2 border-black pb-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Category Buttons */}
            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`retro-btn text-[10px] ${
                      active ? "retro-btn-primary" : ""
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Live Search Input */}
            <div className="relative sm:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects..."
                className="retro-input w-full text-xs"
                aria-label="Search projects"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 font-retro text-xs text-black/60 hover:text-black"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {filteredProjects.map((p, idx) => (
                <article
                  key={p.title}
                  className="flex flex-col justify-between border-2 border-black bg-white p-4 shadow-[2px_2px_0_#000] transition-transform hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    {/* File Header */}
                    <div className="flex items-center justify-between border-b border-black pb-2 select-none">
                      <div className="flex items-center gap-2">
                        <span className="font-retro text-[10px] font-bold text-black/60">
                          {String(idx + 1).padStart(2, "0")}.APP
                        </span>
                      </div>
                      <span className="retro-badge retro-badge-cyan">
                        {p.tags?.[0] || "Featured"}
                      </span>
                    </div>

                    {/* Image Preview with classic Mac frame */}
                    <div className="relative aspect-[16/9] overflow-hidden border border-black bg-[#EAEAEA]">
                      <img
                        src={p.image}
                        alt={p.imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform hover:scale-105"
                      />
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-retro text-base font-bold text-black sm:text-lg">
                      {p.title}
                    </h3>
                    <p className="font-sans text-xs leading-relaxed text-black/80 line-clamp-3">
                      {p.description}
                    </p>

                    {/* Stack Pill Box */}
                    <div className="border border-black/20 bg-[#F9F9F9] p-2 font-retro text-[10px] font-semibold text-black/80">
                      STACK: {p.stack}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-4 flex flex-wrap gap-2 pt-2 border-t border-black/20">
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="retro-btn retro-btn-primary flex-1 text-center"
                    >
                      Live Preview ↗
                    </a>
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="retro-btn flex-1 text-center"
                    >
                      Source Code ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-2 border-black bg-[#FAFAFA] p-8 text-center shadow-[2px_2px_0_#000]">
              <p className="font-retro text-sm font-bold text-black">
                No matching files found.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="retro-btn retro-btn-primary mt-4"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>
      </MacWindowFrame>
    </section>
  );
}
