"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ActivityCategory, ActivityEntry } from "@/data/activities";

interface ActivitiesListProps {
  entries: ActivityEntry[];
}

export function ActivitiesList({ entries }: ActivitiesListProps) {
  const populatedCategories = useMemo(() => {
    const set = new Set<ActivityCategory>();
    for (const item of entries) {
      if (item.activity.trim()) {
        set.add(item.category);
      }
    }
    return Array.from(set);
  }, [entries]);

  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ActivityCategory
  >("All");

  const visibleEntries = useMemo(() => {
    const nonEmpty = entries.filter((item) => item.activity.trim().length > 0);
    if (selectedCategory === "All") return nonEmpty;
    return nonEmpty.filter((item) => item.category === selectedCategory);
  }, [entries, selectedCategory]);

  return (
    <section
      aria-label="Extracurricular activities"
      className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
    >
      {/* Category Bar (Empty categories hidden automatically) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pb-gutter-xl border-b border-light-outline-variant">
        <p className="font-mono text-mono-sm text-light-on-surface-variant">
          {populatedCategories.length > 0
            ? `Showing ${visibleEntries.length} verified ${
                visibleEntries.length === 1 ? "activity" : "activities"
              }. Empty categories are hidden automatically.`
            : "Verified activities, certificates, and descriptions will be populated here as they are supplied. Empty categories are hidden automatically."}
        </p>

        {populatedCategories.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter activities by category"
            className="flex flex-wrap items-center gap-2 shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "All"}
              onClick={() => setSelectedCategory("All")}
              className={`px-3 py-1.5 rounded-sm font-label text-label-lg border transition-colors duration-state-change ${
                selectedCategory === "All"
                  ? "bg-light-primary text-light-on-primary border-light-primary"
                  : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary"
              }`}
            >
              All
            </button>
            {populatedCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-sm font-label text-label-lg border transition-colors duration-state-change ${
                  selectedCategory === cat
                    ? "bg-light-primary text-light-on-primary border-light-primary"
                    : "bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Vertical Timeline + Image-Led Content Block */}
      <div className="relative pt-section-md">
        <div
          aria-hidden="true"
          className="absolute top-14 bottom-4 left-2 lg:left-[25%] w-px bg-light-outline-variant"
        />

        {visibleEntries.length > 0 ? (
          <ol className="flex flex-col gap-section-lg">
            {visibleEntries.map((item) => (
              <li
                key={item.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-0 items-start pl-8 lg:pl-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute left-0.5 lg:left-[25%] top-2 lg:-translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-light-primary bg-light-surface"
                />

                <div className="lg:col-span-3 lg:pr-10 flex flex-col gap-1.5">
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface uppercase tracking-wider">
                    {item.date}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {item.category}
                  </span>
                  <span className="font-label text-label-lg text-light-on-surface pt-1">
                    {item.organization}
                  </span>
                </div>

                <div className="lg:col-span-9 lg:pl-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
                  {item.image && (
                    <div className="md:col-span-5 relative aspect-video w-full bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 360px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`${
                      item.image ? "md:col-span-7" : "md:col-span-12"
                    } flex flex-col gap-gutter-md`}
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                        {item.role}
                      </span>
                      <h2 className="font-headline text-headline-md text-light-on-surface">
                        {item.activity}
                      </h2>
                    </div>

                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {item.description}
                    </p>

                    {item.link && (
                      <div className="pt-1">
                        <a
                          href={item.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
                        >
                          <span>{item.link.label}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          /* Honest Editorial Placeholder Template until actual activities are supplied */
          <ol className="flex flex-col gap-section-lg">
            <li className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-0 items-start pl-8 lg:pl-0">
              <span
                aria-hidden="true"
                className="absolute left-0.5 lg:left-[25%] top-2 lg:-translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-light-primary bg-light-surface"
              />

              <div className="lg:col-span-3 lg:pr-10 flex flex-col gap-1.5">
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface uppercase tracking-wider">
                  [Date / Period]
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  [Category]
                </span>
                <span className="font-label text-label-lg text-light-on-surface pt-1">
                  [Organisation]
                </span>
              </div>

              <div className="lg:col-span-9 lg:pl-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
                <div className="md:col-span-5 relative aspect-video w-full bg-light-surface-container-low border border-light-outline-variant rounded-sm overflow-hidden">
                  <Image
                    src="/images/activity-placeholder.png"
                    alt="Monochrome placeholder frame for supporting activity photograph or certificate"
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className="object-cover"
                  />
                </div>

                <div className="md:col-span-7 flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                      [Role]
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      [Activity Name — To Be Supplied]
                    </h2>
                  </div>

                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    Actual extracurricular activities, leadership roles,
                    competitions, certificates, and verified descriptions will be
                    placed in this layout once provided in{" "}
                    <code className="font-mono text-mono-sm px-1.5 py-0.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm text-light-on-surface">
                      src/data/activities.ts
                    </code>
                    .
                  </p>

                  <div className="pt-1">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
                    >
                      <span>View Background &amp; Profile</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          </ol>
        )}
      </div>
    </section>
  );
}
