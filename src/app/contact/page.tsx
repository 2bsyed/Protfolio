import React from "react";
import type { Metadata } from "next";
import { ArrowUpRight, GraduationCap, Mail } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Syed Abrar Fiaz for software engineering opportunities, applied AI research collaborations, and academic inquiries.",
};

export default function ContactPage() {
  const { contact, github } = SITE_CONFIG;

  return (
    <>
      {/* PAGE HEADER */}
      <section
        id="contact"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop pt-section-lg pb-section-lg lg:pt-section-xl lg:pb-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
          <div className="lg:col-span-8 flex flex-col gap-gutter-md">
            <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
              CONTACT
            </span>
            <h1 className="font-display text-display-xl-mobile lg:text-display-xl text-light-on-surface uppercase text-balance">
              LET&apos;S BUILD SOMETHING MEANINGFUL.
            </h1>
          </div>

          <div className="lg:col-span-4 lg:pb-2">
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              I&apos;m open to meaningful conversations, research
              collaborations, engineering opportunities and interesting technical
              problems.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT INFORMATION & FORM (Asymmetric Editorial Split) */}
      <section
        aria-label="Contact details and message form"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-lg lg:py-section-xl border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-section-md lg:gap-12 items-start">
          {/* Left Column: Direct Links */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                CHANNELS
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Direct Links
              </h2>
            </div>

            <div className="divide-y divide-light-outline-variant border-t border-b border-light-outline-variant">
              {/* Professional Email */}
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <Mail
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface group-hover:underline underline-offset-4">
                        Professional Email
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.email}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Mail
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Professional Email
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.emailPlaceholder}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* GitHub (Verified: github.com/2bsyed) */}
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3">
                  <svg
                    className="w-4 h-4 text-light-on-surface-variant shrink-0"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <div className="flex flex-col">
                    <span className="font-label text-label-lg text-light-on-surface group-hover:underline underline-offset-4">
                      GitHub
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      github.com/{github.username}
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </a>

              {/* LinkedIn */}
              {contact.linkedinUrl ? (
                <a
                  href={contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface group-hover:underline underline-offset-4">
                        LinkedIn
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.linkedinUrl}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface">
                        LinkedIn
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.linkedinPlaceholder}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Google Scholar */}
              {contact.scholarUrl ? (
                <a
                  href={contact.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <GraduationCap
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface group-hover:underline underline-offset-4">
                        Google Scholar
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.scholarUrl}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <GraduationCap
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface">
                        Google Scholar
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.scholarPlaceholder}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ORCID */}
              {contact.orcidUrl ? (
                <a
                  href={contact.orcidUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-4 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path
                        d="M9 10v5M9 7.5h.01M12 10h2a2.5 2.5 0 0 1 0 5h-2v-5z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface group-hover:underline underline-offset-4">
                        ORCID
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.orcidUrl}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <div className="py-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 text-light-on-surface-variant shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path
                        d="M9 10v5M9 7.5h.01M12 10h2a2.5 2.5 0 0 1 0 5h-2v-5z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface">
                        ORCID
                      </span>
                      <span className="font-mono text-mono-sm text-light-on-surface-variant">
                        {contact.orcidPlaceholder}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Clean Contact Form */}
          <div id="contact-form" className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-mono-sm text-light-on-surface-variant uppercase tracking-wider">
                DIRECT MESSAGE
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Send a Note
              </h2>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>

      {/* CLOSING STATEMENT */}
      <section
        aria-label="Closing note"
        className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop py-section-md lg:py-section-lg"
      >
        <p className="font-headline text-headline-md text-light-on-surface-variant text-balance">
          Always interested in learning, building and exploring what&apos;s
          next.
        </p>
      </section>
    </>
  );
}
