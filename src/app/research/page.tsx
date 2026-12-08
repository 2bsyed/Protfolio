import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { RESEARCH_INTERESTS, RESEARCH_WORKS } from "@/data/research";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research interests and investigations by Syed Abrar Fiaz: agentic AI, AI optimization, parameter-efficient machine learning, and AI for cybersecurity.",
};

export default function ResearchPage() {
  return (
    <>
      {/* SECTION 1: PERSONAL RESEARCH INTRODUCTION (Two Columns) */}
      <section
        id="research"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-xl lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
          {/* Left Column: Portrait + RESEARCH PROFILE label */}
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              RESEARCH PROFILE
            </span>
            <div className="relative aspect-[3/4] w-full max-w-sm bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
              <Image
                src={SITE_CONFIG.portrait.src}
                alt={`${SITE_CONFIG.name} — Researcher portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 384px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Headline + Short Introduction */}
          <div className="lg:col-span-8 flex flex-col gap-gutter-xl lg:pt-8">
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
              Exploring intelligent systems and efficient AI.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              My research interests lie at the intersection of artificial
              intelligence, machine learning optimization, agentic systems and
              cybersecurity. I am interested in developing efficient, reliable
              and practical AI systems through experimentation and systematic
              evaluation.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: RESEARCH INTERESTS (Numbered Editorial List) */}
      <section
        aria-labelledby="interests-heading"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              THEMES
            </span>
            <h2
              id="interests-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
            >
              Research Interests
            </h2>
          </div>

          <div className="lg:col-span-8 divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
            {RESEARCH_INTERESTS.map((interest) => (
              <div
                key={interest.number}
                className="py-gutter-xl grid grid-cols-12 gap-gutter-md items-start"
              >
                <span className="col-span-2 font-headline text-headline-md tabular-nums text-light-on-surface-variant">
                  {interest.number}
                </span>
                <div className="col-span-10 flex flex-col gap-2">
                  <h3 className="font-headline text-title-lg text-light-on-surface uppercase tracking-tight">
                    / {interest.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {interest.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SELECTED RESEARCH WORK (Publication-Style List) */}
      <section
        aria-labelledby="work-heading"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md mb-section-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              INVESTIGATIONS
            </span>
            <h2
              id="work-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
            >
              Selected Research Work
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Final-year project work, reproducible experimental studies, and
            exploratory research directions.
          </p>
        </div>

        <div className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
          {RESEARCH_WORKS.map((work) => (
            <article
              key={work.slug}
              className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
            >
              <div className="lg:col-span-2 flex items-baseline gap-4">
                <span className="font-headline text-headline-lg-mobile lg:text-headline-lg tabular-nums text-light-on-surface-variant">
                  {work.number}
                </span>
              </div>

              <div className="lg:col-span-7 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center gap-gutter-md">
                  <span className="font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
                    {work.category}
                  </span>
                  <span className="text-light-outline-variant" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    STATUS: {work.status}
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  {work.title}
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                  {work.shortDescription}
                </p>

                <p className="font-mono text-mono-sm text-light-on-surface-variant">
                  {work.methodologyNote}
                </p>
              </div>

              <div className="lg:col-span-3 flex lg:justify-end items-start pt-1">
                <Link
                  href={`/research/${work.slug}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded transition-colors duration-state-change hover:border-light-primary hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span className="font-label text-label-lg">READ MORE</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
