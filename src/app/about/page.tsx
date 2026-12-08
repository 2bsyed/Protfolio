import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { TechLogo, type TechName } from "@/components/TechLogo";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Syed Abrar Fiaz — Computer Science and Engineering graduate from Daffodil International University focused on backend systems, applied AI, and cybersecurity.",
};

const SKILL_CATEGORIES: { number: string; title: string; items: TechName[] }[] = [
  {
    number: "01",
    title: "PROGRAMMING",
    items: ["Python", "C++", "JavaScript", "TypeScript", "Dart"],
  },
  {
    number: "02",
    title: "BACKEND AND FRAMEWORKS",
    items: ["Django", "FastAPI", "Next.js", "Flutter"],
  },
  {
    number: "03",
    title: "DATA AND AI",
    items: [
      "PyTorch",
      "scikit-learn",
      "CatBoost",
      "XGBoost",
      "Hugging Face",
      "Ollama",
      "LLMs",
    ],
  },
  {
    number: "04",
    title: "DATABASES AND INFRASTRUCTURE",
    items: [
      "PostgreSQL",
      "pgvector",
      "Docker",
      "Git",
      "GitHub",
      "Google Colab",
    ],
  },
];

const PERSONAL_INFO = [
  { label: "Degree", value: "BSc in CSE", mono: false },
  {
    label: "Institution",
    value: "Daffodil International University",
    mono: false,
  },
  { label: "Timeline", value: "2022–2026", mono: true },
  { label: "CGPA", value: "3.59/4.00", mono: true },
  { label: "Location", value: "Bangladesh", mono: false },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* SECTION 1: ABOUT (Spacious Three-Column Editorial Composition) */}
      <section
        id="about"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-xl lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
          {/* LEFT COLUMN (3 Cols): Label + Large Expressive Headline */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              ABOUT
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              ABOUT ME
            </h1>
          </div>

          {/* CENTER COLUMN (4 Cols): Natural-Color Rectangular Portrait */}
          <div className="lg:col-span-4">
            <div className="relative aspect-[3/4] w-full bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
              <Image
                src={SITE_CONFIG.portrait.src}
                alt={SITE_CONFIG.portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* RIGHT COLUMN (5 Cols): Headline, Biography & Personal Information */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-xl">
            <h2 className="font-headline text-headline-md text-light-on-surface text-balance">
              A computer science engineer who enjoys building reliable systems
              and exploring real-world AI problems.
            </h2>

            <div className="flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                I&apos;m Syed Abrar Fiaz, a Computer Science and Engineering
                graduate from Daffodil International University.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                I enjoy turning ideas into production-ready systems, building
                backend architectures and experimenting with machine learning.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                My interests include agentic AI, efficient machine learning, AI
                optimization and cybersecurity. I am particularly interested in
                understanding complex technical problems and developing
                practical, reliable solutions.
              </p>
            </div>

            {/* Personal Information Area */}
            <dl className="pt-gutter-lg border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              {PERSONAL_INFO.map((row, idx) => (
                <div
                  key={row.label}
                  className={`flex flex-wrap items-baseline justify-between gap-2 py-1.5 ${
                    idx < PERSONAL_INFO.length - 1
                      ? "border-b border-light-outline-variant"
                      : ""
                  }`}
                >
                  <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                    {row.label}
                  </dt>
                  <dd
                    className={
                      row.mono
                        ? "font-mono text-mono-sm tabular-nums text-light-on-surface"
                        : "font-label text-label-lg text-light-on-surface"
                    }
                  >
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* SECTION 2: TECHNICAL SKILLS (CV-Style Categories with Monochrome Brand Icons) */}
      <section
        id="skills"
        aria-labelledby="skills-heading"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl mb-section-md">
          <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              CAPABILITIES
            </span>
            <h2
              id="skills-heading"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface uppercase"
            >
              Technical Skills
            </h2>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
              Core languages, backend frameworks, machine learning libraries,
              and infrastructure tools used across engineering and research
              workflows.
            </p>
          </div>
        </div>

        {/* CV-Style Category Rows */}
        <div className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.number}
              className="py-gutter-xl lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
            >
              <div className="lg:col-span-4">
                <h3 className="font-mono text-mono-sm text-light-on-surface uppercase tracking-wider">
                  {category.number}. {category.title}
                </h3>
              </div>
              <ul className="lg:col-span-8 flex flex-wrap items-center gap-x-8 gap-y-5">
                {category.items.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex items-center gap-2.5 text-light-on-surface"
                  >
                    <TechLogo name={tech} />
                    <span className="font-label text-label-lg">{tech}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
