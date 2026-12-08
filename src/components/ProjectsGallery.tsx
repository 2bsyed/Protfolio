"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/config/projects";
import { SITE_CONFIG } from "@/config/site";
import type { ClassifiedRepo } from "@/lib/github";
import { ProjectCard } from "@/components/ProjectCard";

interface ProjectsGalleryProps {
  repos: ClassifiedRepo[];
  isFromFallback: boolean;
  notice?: string;
}

export function ProjectsGallery({
  repos,
  isFromFallback,
  notice,
}: ProjectsGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("All");

  const hasUncategorised = useMemo(
    () => repos.some((repo) => repo.categories.includes("Uncategorised")),
    [repos]
  );

  const visibleFilters = useMemo(
    () =>
      PROJECT_CATEGORIES.filter(
        (cat) => cat !== "Uncategorised" || hasUncategorised
      ),
    [hasUncategorised]
  );

  const filteredRepos = useMemo(() => {
    if (activeFilter === "All") return repos;
    return repos.filter((repo) => repo.categories.includes(activeFilter));
  }, [repos, activeFilter]);

  return (
    <section
      id="projects"
      aria-labelledby="repository-heading"
      className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
    >
      {/* Section Header & GitHub Source Status */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-xl border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
            OPEN SOURCE &amp; ENGINEERING ARCHIVE
          </span>
          <h2
            id="repository-heading"
            className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
          >
            GitHub Repositories
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-md">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm">
            <svg
              className="w-4 h-4 text-light-on-surface shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              @{SITE_CONFIG.github.username} · {repos.length} repositories
            </span>
          </div>

          <a
            href={SITE_CONFIG.github.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
          >
            <span>github.com/{SITE_CONFIG.github.username}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>

      {isFromFallback && notice && (
        <div
          role="status"
          className="mt-gutter-lg px-4 py-3 bg-light-surface-container-low border border-light-outline-variant rounded-sm font-mono text-mono-sm text-light-on-surface-variant"
        >
          {notice}
        </div>
      )}

      {/* PROJECT FILTERS */}
      <div className="pt-gutter-xl pb-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2"
        >
          {visibleFilters.map((category) => {
            const isSelected = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-sm font-label text-label-lg border transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? "bg-light-primary text-light-on-primary border-light-primary"
                    : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary hover:text-light-primary"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums shrink-0">
          Showing {filteredRepos.length} of {repos.length}
        </span>
      </div>

      {/* EDITORIAL PROJECT GRID */}
      {filteredRepos.length === 0 ? (
        <div className="p-gutter-xl border border-light-outline-variant bg-light-surface-container-lowest rounded-sm">
          <p className="font-body text-body-md text-light-on-surface-variant">
            No public repositories match the selected filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
          {filteredRepos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} showPreview />
          ))}
        </div>
      )}
    </section>
  );
}
