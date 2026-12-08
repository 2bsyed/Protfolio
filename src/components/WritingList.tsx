"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  WRITING_CATEGORIES,
  type WritingArticle,
  type WritingCategory,
} from "@/config/writing";

interface WritingListProps {
  articles: WritingArticle[];
}

export function WritingList({ articles }: WritingListProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<WritingCategory>("All");

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <section
      aria-label="Technical journal articles"
      className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
    >
      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter articles by category"
        className="flex flex-wrap items-center gap-2 pb-gutter-xl"
      >
        {WRITING_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(category)}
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

      {/* Vertical Editorial Article List */}
      {filteredArticles.length === 0 ? (
        <div className="border-t border-b border-light-outline-variant py-gutter-xl">
          <p className="font-body text-body-md text-light-on-surface-variant">
            No articles published in{" "}
            <span className="font-mono text-mono-sm text-light-on-surface">
              {selectedCategory}
            </span>{" "}
            yet. Add Markdown files under{" "}
            <code className="font-mono text-mono-sm px-1.5 py-0.5 bg-light-surface-container-low border border-light-outline-variant rounded-sm text-light-on-surface">
              content/writing/
            </code>{" "}
            to publish here.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
          {filteredArticles.map((article) => (
            <article
              key={article.slug}
              className="py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
            >
              <div className="lg:col-span-3 flex flex-col gap-1.5">
                <span className="font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
                  {article.category}
                </span>
                <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                  {article.date} · {article.readingTime}
                </span>
                {article.isTemplate && (
                  <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider pt-0.5">
                    [TEMPLATE ENTRY]
                  </span>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col gap-2">
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  <Link
                    href={`/writing/${encodeURIComponent(article.slug)}`}
                    className="hover:underline underline-offset-4"
                  >
                    {article.title}
                  </Link>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                  {article.summary}
                </p>
              </div>

              <div className="lg:col-span-2 lg:text-right pt-1">
                <Link
                  href={`/writing/${encodeURIComponent(article.slug)}`}
                  className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
