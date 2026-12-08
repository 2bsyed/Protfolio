import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { EDUCATION_ENTRIES } from "@/data/education";

export const metadata: Metadata = {
  title: "Education",
  description:
    "Academic background of Syed Abrar Fiaz — BSc in Computer Science and Engineering at Daffodil International University (CGPA 3.59/4.00).",
};

export default function EducationPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section
        id="education"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-lg lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              EDUCATION
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              ACADEMIC JOURNEY.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              My academic background and educational milestones.
            </p>
          </div>
        </div>
      </section>

      {/* VERTICAL ACADEMIC TIMELINE */}
      <section
        aria-label="Academic timeline"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl"
      >
        <div className="relative">
          {/* Continuous Thin Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-0 left-2 lg:left-[25%] w-px bg-light-outline-variant"
          />

          <div className="flex flex-col gap-section-xl">
            {EDUCATION_ENTRIES.map((edu) => (
              <div
                key={edu.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-0 items-start pl-8 lg:pl-0"
              >
                {/* Prominent Circular Outlined Timeline Node */}
                <span
                  aria-hidden="true"
                  className="absolute left-0 lg:left-[25%] top-3 lg:-translate-x-1/2 w-4 h-4 rounded-full border-2 border-light-primary bg-light-surface"
                />

                {/* Left Column: Study Period & Status */}
                <div className="lg:col-span-3 lg:pr-10 flex flex-col gap-gutter-sm">
                  <span className="font-mono text-mono-sm tabular-nums text-light-on-surface uppercase tracking-wider">
                    {edu.period}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    Status: {edu.status}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {edu.location}
                  </span>
                </div>

                {/* Right Column: University, Degree, Metadata Grid & Academic Details */}
                <div className="lg:col-span-9 lg:pl-12 flex flex-col gap-gutter-xl">
                  {/* University & Degree in Large Display Typography */}
                  <div className="flex flex-col gap-gutter-sm">
                    <h2 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                      {edu.institution}
                    </h2>
                    <p className="font-headline text-headline-md text-light-on-surface-variant text-balance">
                      {edu.degree}
                    </p>
                  </div>

                  {/* Structured Key-Value Academic Details */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-light-outline-variant divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant">
                    <div className="py-4 sm:pr-6 flex flex-col gap-1">
                      <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                        Degree
                      </dt>
                      <dd className="font-label text-label-lg text-light-on-surface">
                        {edu.degreeShort}
                      </dd>
                    </div>
                    <div className="py-4 sm:px-6 flex flex-col gap-1">
                      <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                        University
                      </dt>
                      <dd className="font-label text-label-lg text-light-on-surface">
                        {edu.universityShort}
                      </dd>
                    </div>
                    <div className="py-4 sm:px-6 flex flex-col gap-1">
                      <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                        Study Period
                      </dt>
                      <dd className="font-label text-label-lg tabular-nums text-light-on-surface">
                        {edu.period}
                      </dd>
                    </div>
                    <div className="py-4 sm:pl-6 flex flex-col gap-1">
                      <dt className="font-mono text-mono-sm text-light-on-surface-variant uppercase">
                        CGPA
                      </dt>
                      <dd className="font-label text-label-lg tabular-nums text-light-on-surface">
                        {edu.cgpa}
                      </dd>
                    </div>
                  </dl>

                  {/* Academic Projects (Verified Work) */}
                  <div className="flex flex-col gap-gutter-md">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                      ACADEMIC PROJECTS
                    </span>
                    <div className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
                      {edu.academicProjects.map((proj) => (
                        <Link
                          key={proj.title}
                          href={proj.href}
                          className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 group"
                        >
                          <div className="flex flex-col gap-1">
                            <span className="font-body text-title-md text-light-on-surface group-hover:underline underline-offset-4">
                              {proj.title}
                            </span>
                            <span className="font-body text-body-md text-light-on-surface-variant">
                              {proj.summary}
                            </span>
                          </div>
                          <span className="font-label text-label-lg text-light-primary shrink-0">
                            {proj.ctaLabel}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Coursework, Achievements & Certificates Slots */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl pt-2">
                    <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                        RELEVANT COURSEWORK
                      </span>
                      {edu.coursework.length > 0 ? (
                        <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                          {edu.coursework.map((course) => (
                            <li key={course}>{course}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          Verified transcript coursework will be listed here
                          when finalized.
                        </p>
                      )}
                    </div>

                    <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                        ACADEMIC ACHIEVEMENTS
                      </span>
                      {edu.achievements.length > 0 ? (
                        <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                          {edu.achievements.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          Verified academic distinctions and honors will be
                          listed here when available.
                        </p>
                      )}
                    </div>

                    <div className="border-t border-light-outline-variant pt-4 flex flex-col gap-2">
                      <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                        CERTIFICATES
                      </span>
                      {edu.certificates.length > 0 ? (
                        <ul className="flex flex-col gap-1.5 font-body text-body-md text-light-on-surface-variant">
                          {edu.certificates.map((cert) => (
                            <li key={cert.title}>
                              {cert.title} — {cert.issuer} ({cert.date})
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                          Verified academic certificates will be linked here
                          once supplied.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
