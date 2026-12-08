import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { SITE_CONFIG } from "@/config/site";
import { getPublicRepositories } from "@/lib/github";
import { ProjectsGallery } from "@/components/ProjectsGallery";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Open-source repositories and engineering projects by Syed Abrar Fiaz, dynamically retrieved from GitHub (github.com/2bsyed).",
};

export default async function ProjectsPage() {
  const { repos, isFromFallback, notice } = await getPublicRepositories();

  return (
    <>
      {/* SECTION 1: COMPACT PERSONAL INTRODUCTION */}
      <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-lg lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl lg:gap-12 items-start">
          {/* Left Column: Compact Color Portrait */}
          <div className="lg:col-span-3 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              PROJECTS
            </span>
            <div className="relative aspect-[4/5] w-44 sm:w-52 lg:w-full max-w-[260px] bg-light-surface-container-low border border-light-outline-variant overflow-hidden">
              <Image
                src={SITE_CONFIG.portrait.src}
                alt={SITE_CONFIG.portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 208px, 260px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Editorial Headline + Description */}
          <div className="lg:col-span-9 flex flex-col gap-gutter-lg lg:pt-7">
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface text-balance">
              Building software that solves real problems.
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              I enjoy designing backend systems, developing AI-powered
              applications and turning technical ideas into practical software
              products.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: PROJECT REPOSITORY GALLERY */}
      <ProjectsGallery
        repos={repos}
        isFromFallback={isFromFallback}
        notice={notice}
      />
    </>
  );
}
