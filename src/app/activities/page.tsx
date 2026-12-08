import React from "react";
import type { Metadata } from "next";
import { ACTIVITIES_DATA } from "@/data/activities";
import { ActivitiesList } from "@/components/ActivitiesList";

export const metadata: Metadata = {
  title: "Activities",
  description:
    "Extracurricular activities, technical communities, competitions, workshops, and leadership contributions of Syed Abrar Fiaz.",
};

export default function ActivitiesPage() {
  return (
    <>
      {/* PAGE HEADER */}
      <section
        id="activities"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-lg lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              BEYOND ENGINEERING
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              BEYOND THE CODE.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              A collection of activities, experiences and contributions outside
              my regular academic and engineering work.
            </p>
          </div>
        </div>
      </section>

      <ActivitiesList entries={ACTIVITIES_DATA} />
    </>
  );
}
