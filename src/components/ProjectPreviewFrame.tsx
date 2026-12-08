"use client";

import React, { useState } from "react";

interface ProjectPreviewFrameProps {
  name: string;
  language: string | null;
  topics: string[];
  imageUrl?: string | null;
  className?: string;
}

export function ProjectPreviewFrame({
  name,
  language,
  topics,
  imageUrl,
  className = "aspect-video w-full",
}: ProjectPreviewFrameProps) {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <div
        className={`${className} bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden relative`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={`${name} project preview`}
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const displayTopics = topics.slice(0, 3);

  return (
    <div
      className={`${className} bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden relative flex flex-col justify-between p-6 select-none`}
      aria-label={`${name} repository schematic preview`}
    >
      {/* Subtle monochrome editorial architectural grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full text-light-outline-variant opacity-45 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${name.replace(/[^a-zA-Z0-9_-]/g, "")}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#grid-${name.replace(/[^a-zA-Z0-9_-]/g, "")})`}
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-mono text-label-sm uppercase tracking-wider px-2 py-0.5 bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant">
          {language || "REPOSITORY"}
        </span>
        <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
          2BSYED / GITHUB
        </span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className="font-display text-headline-md text-light-on-surface tracking-tight truncate">
          {name}
        </p>
        {displayTopics.length > 0 && (
          <p className="font-mono text-mono-sm text-light-on-surface-variant mt-1 truncate">
            {displayTopics.join(" · ")}
          </p>
        )}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-light-outline-variant pt-2.5">
        <span className="font-mono text-label-sm text-light-on-surface-variant uppercase tracking-wider">
          Preview image not supplied
        </span>
        <span className="w-2 h-2 rounded-full bg-light-on-surface" aria-hidden="true" />
      </div>
    </div>
  );
}
