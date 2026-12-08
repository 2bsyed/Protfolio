"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Download, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/config/site";
import type { CvAvailability } from "@/lib/cv";

interface HeaderProps {
  cv: CvAvailability;
}

function getActiveNavIdFromPath(pathname: string): string {
  if (pathname === "/") return "";
  const match = NAV_ITEMS.find(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`)
  );
  return match ? match.id : "";
}

export function Header({ cv }: HeaderProps) {
  const pathname = usePathname();
  const routeActiveId = getActiveNavIdFromPath(pathname);
  const [overrideActive, setOverrideActive] = useState<{
    pathname: string;
    id: string;
  } | null>(null);
  const [mobileOpenState, setMobileOpenState] = useState<{
    pathname: string;
    open: boolean;
  }>({ pathname, open: false });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [indicatorStyle, setIndicatorStyle] = useState<{
    width: number;
    offsetX: number;
    visible: boolean;
  }>({
    width: 0,
    offsetX: 0,
    visible: false,
  });

  const activeId =
    overrideActive && overrideActive.pathname === pathname
      ? overrideActive.id
      : routeActiveId;
  const mobileOpen =
    mobileOpenState.pathname === pathname ? mobileOpenState.open : false;

  const navListRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const updateIndicatorToId = useCallback((id: string) => {
    const listEl = navListRef.current;
    const targetEl = id ? linkRefs.current[id] : null;
    if (!listEl || !targetEl) {
      setIndicatorStyle((prev) =>
        prev.visible ? { ...prev, visible: false } : prev
      );
      return;
    }

    const listRect = listEl.getBoundingClientRect();
    const linkRect = targetEl.getBoundingClientRect();
    setIndicatorStyle({
      width: linkRect.width,
      offsetX: linkRect.left - listRect.left,
      visible: true,
    });
  }, []);

  // Update underline position on activeId change or viewport resize
  useEffect(() => {
    const raf = requestAnimationFrame(() => updateIndicatorToId(activeId));
    const handleResize = () => updateIndicatorToId(activeId);
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
    };
  }, [activeId, updateIndicatorToId]);

  // Update active underline while scrolling sections on pages that expose matching section IDs
  useEffect(() => {
    const sectionElements = NAV_ITEMS.map((item) => ({
      id: item.id,
      el: document.getElementById(item.id),
    })).filter((entry): entry is { id: string; el: HTMLElement } =>
      Boolean(entry.el)
    );

    if (sectionElements.length === 0) return;

    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      let matchedId = getActiveNavIdFromPath(pathname);
      for (const { id, el } of sectionElements) {
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (scrollMarker >= top && scrollMarker < bottom) {
          matchedId = id;
          break;
        }
      }
      if (matchedId) {
        setOverrideActive({ pathname, id: matchedId });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpenState({ pathname, open: false });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen, pathname]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const handleCvAction = () => {
    if (!cv.available) {
      showToast(
        `CV PDF required: supply public/cv/${cv.filename} to enable download.`
      );
      return;
    }

    const link = document.createElement("a");
    link.href = cv.publicPath;
    link.download = cv.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Downloading ${cv.filename}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-[1320px] mx-auto px-page-margin-mobile md:px-gutter-xl lg:px-page-margin-desktop h-[72px] flex items-center justify-between gap-gutter-lg">
          {/* Brand Monogram */}
          <Link
            href="/"
            className="font-display text-title-lg tracking-tight text-light-primary shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary"
            aria-label={`${SITE_CONFIG.name} — Home`}
          >
            {SITE_CONFIG.monogram}
          </Link>

          {/* Desktop Navigation with Gliding Slim Dark Rounded Underline */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
            <div
              ref={navListRef}
              className="relative flex items-center gap-gutter-lg"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    onClick={() =>
                      setOverrideActive({ pathname: item.href, id: item.id })
                    }
                    aria-current={isActive ? "page" : undefined}
                    className={`relative py-2 font-label text-label-lg transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary ${
                      isActive
                        ? "text-light-primary"
                        : "text-light-on-surface-variant hover:text-light-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              {/* Active Slim Dark Rounded Underline Indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-light-primary rounded-full transition-[transform,width,opacity] duration-nav-underline ease-nav-underline"
                style={{
                  width: `${indicatorStyle.width}px`,
                  transform: `translateX(${indicatorStyle.offsetX}px)`,
                  opacity: indicatorStyle.visible ? 1 : 0,
                }}
              />
            </div>
          </nav>

          {/* Right Actions: Black Download CV Button + Mobile Menu Trigger */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            {cv.available ? (
              <a
                href={cv.publicPath}
                download={cv.filename}
                onClick={() => showToast(`Downloading ${cv.filename}`)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary rounded transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-label text-label-lg">Download CV</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCvAction}
                title={`CV asset missing — add public/cv/${cv.filename}`}
                aria-label={`Download CV (CV PDF asset required at public/cv/${cv.filename})`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-light-primary text-light-on-primary rounded transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span className="font-label text-label-lg">Download CV</span>
              </button>
            )}

            <button
              type="button"
              onClick={() =>
                setMobileOpenState((prev) => ({
                  pathname,
                  open: prev.pathname === pathname ? !prev.open : true,
                }))
              }
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant rounded transition-colors duration-state-change hover:border-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="lg:hidden border-t border-light-outline-variant bg-light-surface px-page-margin-mobile md:px-gutter-xl py-gutter-lg"
          >
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-gutter-md">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setOverrideActive({ pathname: item.href, id: item.id });
                      setMobileOpenState({ pathname: item.href, open: false });
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`py-1 font-label text-label-lg transition-colors duration-state-change ${
                      isActive
                        ? "text-light-primary underline decoration-2 underline-offset-8"
                        : "text-light-on-surface-variant hover:text-light-primary"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* Non-navigating PDF Status Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-6 z-50 bg-light-primary text-light-on-primary px-5 py-3 rounded border border-light-primary-container flex items-center gap-3 max-w-sm"
        >
          <Check className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span className="font-label text-label-lg">{toastMessage}</span>
        </div>
      )}
    </>
  );
}
