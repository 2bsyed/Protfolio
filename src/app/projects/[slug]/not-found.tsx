import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function ProjectNotFound() {
  return (
    <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-xl">
      <div className="max-w-2xl flex flex-col gap-gutter-lg">
        <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
          404 / REPOSITORY UNAVAILABLE
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface">
          Repository not found.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          The requested repository could not be found under{" "}
          <span className="font-mono text-mono-sm text-light-on-surface">
            github.com/{SITE_CONFIG.github.username}
          </span>
          . It may have been renamed, made private, or removed.
        </p>
        <div className="flex flex-wrap items-center gap-gutter-md pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-light-primary text-light-on-primary rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
          <a
            href={SITE_CONFIG.github.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded font-label text-label-lg hover:border-light-primary transition-colors"
          >
            <span>Open GitHub Profile</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
