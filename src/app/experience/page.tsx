import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPERIENCE_ENTRIES } from "@/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional and academic engineering experience timeline of Syed Abrar Fiaz.",
};

export default function ExperiencePage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section
        id="experience"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-lg lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              EXPERIENCE
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              THE JOURNEY SO FAR.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              A timeline of my professional experiences, engineering
              contributions and selected academic projects.
            </p>
          </div>
        </div>
      </section>

      {/* VERTICAL PROFESSIONAL TIMELINE */}
      <section
        aria-label="Professional and academic timeline"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
      >
        <div className="relative">
          {/* Continuous Thin Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-2 lg:left-[33.333333%] w-px bg-light-outline-variant"
          />

          <ol className="flex flex-col gap-section-lg lg:gap-section-xl">
            {EXPERIENCE_ENTRIES.map((entry) => (
              <li
                key={entry.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-0 items-start pl-8 lg:pl-0"
              >
                {/* Circular Outlined Node on Timeline */}
                <span
                  aria-hidden="true"
                  className="absolute left-0.5 lg:left-[33.333333%] top-2 lg:-translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-light-primary bg-light-surface"
                />

                {/* Left Column: Date & Organization */}
                <div className="lg:col-span-4 lg:pr-12 flex flex-col gap-1.5">
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant uppercase tracking-wider">
                    {entry.date}
                  </span>
                  <h2 className="font-display text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                    {entry.organization}
                  </h2>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {entry.categoryLabel}
                  </span>
                </div>

                {/* Right Column: Role, Contribution, Tags & Link */}
                <div className="lg:col-span-8 lg:pl-12 flex flex-col gap-gutter-md">
                  <h3 className="font-headline text-headline-md text-light-on-surface">
                    {entry.role}
                  </h3>

                  <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                    {entry.description}
                  </p>

                  {entry.contributions.length > 0 && (
                    <ul className="flex flex-col gap-2 pl-5 list-disc font-body text-body-md text-light-on-surface-variant max-w-prose">
                      {entry.contributions.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {entry.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-mono-sm px-2.5 py-1 bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant rounded-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {entry.projectLink && (
                    <div className="pt-2">
                      <Link
                        href={entry.projectLink.href}
                        className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4"
                      >
                        <span>{entry.projectLink.label}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
