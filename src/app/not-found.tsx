import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-xl">
      <div className="max-w-2xl flex flex-col gap-gutter-lg">
        <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
          404 / PAGE NOT FOUND
        </span>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface uppercase">
          Page not found.
        </h1>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          The requested page does not exist or has been moved.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-light-primary text-light-on-primary rounded font-label text-label-lg hover:bg-light-primary-container transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
