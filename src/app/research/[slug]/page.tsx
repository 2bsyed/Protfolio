import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import {
  getAdjacentResearchWorks,
  getResearchWorkBySlug,
  RESEARCH_WORKS,
} from "@/data/research";

interface ResearchDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return RESEARCH_WORKS.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: ResearchDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = getResearchWorkBySlug(slug);
  if (!work) {
    return { title: "Research Not Found" };
  }
  return {
    title: work.title,
    description: work.abstract,
  };
}

export default async function ResearchDetailPage({
  params,
}: ResearchDetailPageProps) {
  const { slug } = await params;
  const work = getResearchWorkBySlug(slug);
  if (!work) {
    notFound();
  }

  const { prev, next } = getAdjacentResearchWorks(work.slug);
  const stageCount = work.pipelineStages.length;
  const svgWidth = stageCount * 166 + (stageCount - 1) * 26;

  return (
    <>
      {/* BREADCRUMB, OVERSIZED TITLE & METADATA */}
      <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-md pb-section-lg border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-mono-sm text-light-on-surface-variant"
          >
            <Link
              href="/research"
              className="hover:text-light-primary transition-colors"
            >
              Research
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface">{work.workType}</span>
          </nav>

          <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance max-w-5xl">
            {work.title}
          </h1>

          {/* 5-Column Metadata Strip */}
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-b border-light-outline-variant divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant">
            <div className="py-4 sm:pr-4 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Category
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {work.category}
              </dd>
            </div>
            <div className="py-4 sm:px-4 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Status
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {work.status}
              </dd>
            </div>
            <div className="py-4 sm:px-4 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Date
              </dt>
              <dd className="font-mono text-mono-sm tabular-nums text-light-on-surface">
                {work.date}
              </dd>
            </div>
            <div className="py-4 sm:px-4 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Dataset / Scope
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {work.datasetSummary}
              </dd>
            </div>
            <div className="py-4 sm:pl-4 flex flex-col gap-1">
              <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                Affiliation
              </dt>
              <dd className="font-label text-label-lg text-light-on-surface">
                {work.collaborators}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* STRUCTURED ACADEMIC SECTIONS */}
      <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop">
        <div className="divide-y divide-light-outline-variant">
          {/* ABSTRACT */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              ABSTRACT
            </h2>
            <p className="lg:col-span-8 font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {work.abstract}
            </p>
          </div>

          {/* MOTIVATION */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              MOTIVATION
            </h2>
            <div className="lg:col-span-8 flex flex-col gap-gutter-md max-w-prose">
              {work.motivation.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-body text-body-md text-light-on-surface-variant text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* RESEARCH QUESTIONS */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              RESEARCH QUESTIONS
            </h2>
            <div className="lg:col-span-8 flex flex-col divide-y divide-light-outline-variant border-t border-b border-light-outline-variant max-w-prose">
              {work.researchQuestions.map((rq) => (
                <div
                  key={rq.id}
                  className="py-4 grid grid-cols-12 gap-4 items-baseline"
                >
                  <span className="col-span-2 font-mono text-mono-sm text-light-on-surface">
                    {rq.id}
                  </span>
                  <p className="col-span-10 font-body text-body-md text-light-on-surface-variant text-pretty">
                    {rq.question}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RELATED WORK */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              RELATED WORK
            </h2>
            <div className="lg:col-span-8 flex flex-col gap-gutter-md max-w-prose">
              <ul className="flex flex-col gap-gutter-md">
                {work.relatedWork.map((item, idx) => (
                  <li
                    key={item.title}
                    className={`flex flex-col gap-1 ${
                      idx < work.relatedWork.length - 1
                        ? "pb-4 border-b border-light-outline-variant"
                        : ""
                    }`}
                  >
                    <span className="font-title text-title-md text-light-on-surface">
                      {item.title}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      {item.summary}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* METHODOLOGY */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              METHODOLOGY
            </h2>
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                {work.methodologyDescription}
              </p>

              {/* Monochrome SVG Pipeline Diagram */}
              <div className="w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-sm p-6 overflow-x-auto">
                <svg
                  className="w-full min-w-[640px] h-auto text-light-on-surface"
                  viewBox={`0 0 ${svgWidth} 120`}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  role="img"
                  aria-label={`${work.title} methodology pipeline diagram`}
                >
                  {work.pipelineStages.map((stage, idx) => {
                    const x = idx * (166 + 26) + 2;
                    const boxFill = stage.isTerminal ? "#000000" : "#F7F3F2";
                    const titleFill = stage.isTerminal ? "#FFFFFF" : "#1C1B1B";
                    const subFill = stage.isTerminal ? "#C8C6C5" : "#444748";
                    return (
                      <g key={stage.step}>
                        <rect
                          x={x}
                          y={24}
                          width={162}
                          height={72}
                          rx={2}
                          stroke="currentColor"
                          strokeWidth={stage.isTerminal ? 1.5 : 1.25}
                          fill={boxFill}
                        />
                        <text
                          x={x + 81}
                          y={54}
                          textAnchor="middle"
                          fill={titleFill}
                          fontFamily="monospace"
                          fontSize="10"
                        >
                          {stage.step}
                        </text>
                        <text
                          x={x + 81}
                          y={72}
                          textAnchor="middle"
                          fill={subFill}
                          fontFamily="sans-serif"
                          fontSize="11"
                        >
                          {stage.label}
                        </text>
                        {idx < stageCount - 1 && (
                          <path
                            d={`M${x + 162} 60H${x + 186}M${x + 182} 56L${x + 186} 60L${x + 182} 64`}
                            stroke="currentColor"
                            strokeWidth={1.25}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>

          {/* DATASET */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              DATASET
            </h2>
            <p className="lg:col-span-8 font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              {work.datasetDetails}
            </p>
          </div>

          {/* EXPERIMENTAL SETUP */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              EXPERIMENTAL SETUP
            </h2>
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
              {work.experimentalSetup.map((item) => (
                <div
                  key={item.label}
                  className="border border-light-outline-variant p-5 flex flex-col gap-2"
                >
                  <span className="font-mono text-mono-sm text-light-on-surface uppercase">
                    {item.label}
                  </span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RESULTS */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              RESULTS
            </h2>
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <div className="bg-light-surface-container-low border border-light-outline-variant p-6 flex flex-col gap-gutter-md">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant pb-3">
                  <span className="font-mono text-mono-sm text-light-on-surface uppercase">
                    EVALUATION SUMMARY
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    {work.resultsStatus}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {work.resultsDescription}
                </p>
                <div className="overflow-x-auto border border-light-outline-variant bg-light-surface-container-lowest">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-light-outline-variant">
                        {work.resultsHeaders.map((header) => (
                          <th
                            key={header}
                            className="py-3 px-4 font-mono text-mono-sm text-light-on-surface uppercase"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-light-outline-variant">
                      {work.resultsRows.map((row) => (
                        <tr key={row.model}>
                          <td className="py-3 px-4 font-label text-label-lg text-light-on-surface">
                            {row.model}
                          </td>
                          {row.columns.map((cell, idx) => (
                            <td
                              key={idx}
                              className="py-3 px-4 font-mono text-mono-sm text-light-on-surface-variant"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* LIMITATIONS & FUTURE DIRECTIONS */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              LIMITATIONS &amp; FUTURE DIRECTIONS
            </h2>
            <div className="lg:col-span-8 flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="font-semibold text-light-on-surface">
                  Limitations:{" "}
                </strong>
                {work.limitations}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="font-semibold text-light-on-surface">
                  Future directions:{" "}
                </strong>
                {work.futureDirections}
              </p>
            </div>
          </div>

          {/* CODE & PAPER LINKS */}
          <div className="py-section-md grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
            <h2 className="lg:col-span-4 font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
              CODE &amp; RESOURCES
            </h2>
            <div className="lg:col-span-8 flex flex-wrap items-center gap-gutter-md">
              {work.resources.codeUrl && (
                <a
                  href={work.resources.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded hover:border-light-primary transition-colors font-label text-label-lg"
                >
                  <span>{work.resources.codeLabel || "GitHub Repository"}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              {work.resources.datasetUrl && (
                <a
                  href={work.resources.datasetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded hover:border-light-primary transition-colors font-label text-label-lg"
                >
                  <span>{work.resources.datasetLabel || "Dataset Reference"}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </a>
              )}
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {work.resources.paperNote}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PREVIOUS / NEXT RESEARCH NAVIGATION */}
      <nav
        aria-label="Research project navigation"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-md border-t border-light-outline-variant"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          {prev ? (
            <Link
              href={`/research/${prev.slug}`}
              className="group border border-light-outline-variant p-6 flex flex-col gap-2 hover:border-light-primary transition-colors"
            >
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                ← PREVIOUS RESEARCH
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                {prev.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/research"
              className="group border border-light-outline-variant p-6 flex flex-col gap-2 hover:border-light-primary transition-colors"
            >
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                ← BACK TO INDEX
              </span>
              <span className="font-title text-title-md text-light-on-surface">
                All Research Themes &amp; Work
              </span>
            </Link>
          )}

          {next ? (
            <Link
              href={`/research/${next.slug}`}
              className="group border border-light-outline-variant p-6 flex flex-col items-start sm:items-end gap-2 hover:border-light-primary transition-colors"
            >
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                NEXT RESEARCH →
              </span>
              <span className="font-title text-title-md text-light-on-surface sm:text-right">
                {next.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/research"
              className="group border border-light-outline-variant p-6 flex flex-col items-start sm:items-end gap-2 hover:border-light-primary transition-colors"
            >
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                RESEARCH OVERVIEW →
              </span>
              <span className="font-title text-title-md text-light-on-surface sm:text-right">
                All Research Themes &amp; Work
              </span>
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
