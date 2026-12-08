import React from "react";
import type { Metadata } from "next";
import { getAllWritingArticles } from "@/lib/writing";
import { WritingList } from "@/components/WritingList";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical writing, research notes, and engineering essays by Syed Abrar Fiaz.",
};

export default function WritingPage() {
  const articles = getAllWritingArticles();

  return (
    <>
      {/* PAGE HEADER */}
      <section
        id="writing"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-lg lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              NOTES &amp; IDEAS
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              THINKING THROUGH TECHNICAL PROBLEMS.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Research notes, engineering lessons, technical experiments and
              ideas worth documenting.
            </p>
          </div>
        </div>
      </section>

      <WritingList articles={articles} />
    </>
  );
}
