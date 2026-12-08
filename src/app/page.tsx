import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { getFeaturedRepositories } from "@/lib/github";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — Building Intelligent Systems`,
  description:
    "Syed Abrar Fiaz — Computer science engineer focused on backend systems, machine learning, agentic AI, and AI for cybersecurity.",
};

const HIGHLIGHTS = [
  {
    number: "01",
    title: "/ RESEARCH",
    description:
      "Exploring agentic AI, AI optimization, efficient machine learning and AI for cybersecurity.",
    href: "/research",
  },
  {
    number: "02",
    title: "/ PROJECTS",
    description:
      "Building backend systems, AI-powered applications and practical software products.",
    href: "/projects",
  },
  {
    number: "03",
    title: "/ EXPERIENCE",
    description: "Selected professional and engineering experience.",
    href: "/experience",
  },
  {
    number: "04",
    title: "/ EDUCATION",
    description:
      "Computer Science and Engineering at Daffodil International University.",
    href: "/education",
  },
  {
    number: "05",
    title: "/ EXTRACURRICULAR ACTIVITIES",
    description: "Selected academic, technical and extracurricular activities.",
    href: "/activities",
  },
  {
    number: "06",
    title: "/ WRITING",
    description:
      "Research notes, technical articles and engineering insights.",
    href: "/writing",
  },
] as const;

export default async function HomePage() {
  const { repos: featuredRepos } = await getFeaturedRepositories(4);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    jobTitle: "Software Engineer & Aspiring Researcher",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Daffodil International University",
    },
    sameAs: [SITE_CONFIG.github.profileUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* HERO SECTION: Oversized Editorial Typography + Portrait */}
      <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-xl lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-end">
          {/* Left 7 Columns: Dominant Display Headline + Introduction */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-xl">
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              BUILDING
              <br />
              INTELLIGENT
              <br />
              SYSTEMS.
            </h1>

            <div className="flex flex-col gap-gutter-lg max-w-prose">
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                I&apos;m Syed Abrar Fiaz, a computer science engineer focused on
                backend systems, machine learning, and AI for cybersecurity.
              </p>
              <div className="pt-gutter-md border-t border-light-outline-variant">
                <p className="font-mono text-mono-sm text-light-on-surface tracking-wider uppercase">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Right 4 Columns (Offset): Natural-Color Rectangular Portrait */}
          <div className="lg:col-span-4 lg:col-start-9">
            <div className="relative aspect-[3/4] w-full max-w-[360px] lg:max-w-none bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
              <Image
                src={SITE_CONFIG.portrait.src}
                alt={SITE_CONFIG.portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 360px, 33vw"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED HIGHLIGHTS: Numbered Editorial Navigation Rows */}
      <section
        aria-labelledby="highlights-heading"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl border-b border-light-outline-variant"
      >
        <div className="mb-gutter-xl">
          <h2
            id="highlights-heading"
            className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider"
          >
            Selected Highlights
          </h2>
        </div>

        <nav
          aria-label="Portfolio highlights"
          className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant"
        >
          {HIGHLIGHTS.map((item) => (
            <Link
              key={item.number}
              href={item.href}
              className="group grid grid-cols-12 items-center gap-gutter-md py-gutter-xl lg:py-10 px-gutter-md -mx-gutter-md transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="col-span-2 font-headline text-headline-lg-mobile lg:text-headline-lg tabular-nums text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change">
                {item.number}
              </span>

              <div className="col-span-9 flex flex-col gap-1">
                <h3 className="font-headline text-title-lg text-light-on-surface uppercase tracking-tight">
                  {item.title}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {item.description}
                </p>
              </div>

              <div className="col-span-1 flex justify-end">
                <ArrowRight
                  className="w-5 h-5 text-light-on-surface-variant group-hover:text-light-primary transition-transform duration-state-change group-hover:translate-x-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </nav>
      </section>

      {/* CURATED FEATURED REPOSITORIES (Dynamic GitHub Integration) */}
      {featuredRepos.length > 0 && (
        <section
          aria-labelledby="featured-projects-heading"
          className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-section-md">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                OPEN SOURCE HIGHLIGHTS
              </span>
              <h2
                id="featured-projects-heading"
                className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface"
              >
                Featured Projects
              </h2>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-label text-label-lg text-light-primary hover:underline underline-offset-4 shrink-0"
            >
              <span>All Repositories</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
            {featuredRepos.map((repo) => (
              <ProjectCard key={repo.id} repo={repo} showPreview />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
