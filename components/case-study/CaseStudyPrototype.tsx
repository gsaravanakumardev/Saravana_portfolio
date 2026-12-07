"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Images,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import type { DesignScreenFlow } from "@/data/design-screen-flows";

type PrototypeDevice = "mobile" | "desktop";
type ScreenViewer = { flowIndex: number; screenIndex: number };

type CaseStudyPrototypeProps = {
  projectTitle: string;
  title: string;
  description: string;
  cardBg: string;
  screenFlows: DesignScreenFlow[];
  prototypes: {
    devices: PrototypeDevice[];
    mobile?: string;
    desktop?: string;
  };
};

const deviceDetails: Record<
  PrototypeDevice,
  { label: string; icon: typeof Smartphone }
> = {
  mobile: { label: "Mobile prototype", icon: Smartphone },
  desktop: { label: "Desktop prototype", icon: Monitor },
};

function moveScreen(
  current: ScreenViewer | null,
  screenFlows: DesignScreenFlow[],
  direction: -1 | 1
): ScreenViewer | null {
  if (!current) return null;

  const lastIndex = screenFlows[current.flowIndex].screens.length - 1;
  return {
    ...current,
    screenIndex: Math.max(
      0,
      Math.min(lastIndex, current.screenIndex + direction)
    ),
  };
}

export default function CaseStudyPrototype({
  projectTitle,
  title,
  description,
  cardBg,
  screenFlows,
  prototypes,
}: CaseStudyPrototypeProps) {
  const [viewer, setViewer] = useState<ScreenViewer | null>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const isOpen = viewer !== null;
  const activeFlow = viewer ? screenFlows[viewer.flowIndex] : null;
  const activeScreen = viewer && activeFlow
    ? activeFlow.screens[viewer.screenIndex]
    : null;
  const availablePrototypes = prototypes.devices.flatMap((device) => {
    const href = prototypes[device];
    return href ? [{ device, href }] : [];
  });

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const openButton = openButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      openButton?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setViewer(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setViewer((current) => moveScreen(current, screenFlows, -1));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setViewer((current) => moveScreen(current, screenFlows, 1));
      } else if (event.key === "Tab") {
        const focusableElements =
          dialogRef.current?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          );
        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, screenFlows]);

  return (
    <>
      <section
        aria-labelledby="case-study-prototype-title"
        className="group relative flex flex-col gap-6 rounded-[6px] border border-black/10 bg-[var(--bg2)] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] dark:border-white/10 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10"
      >
        <span className="absolute bottom-[calc(100%+6px)] left-0 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] transition-colors group-hover:text-[#F24E1E] dark:text-[#8f8e8b]">
          <svg
            viewBox="0 0 16 16"
            className="h-3.5 w-3.5 fill-none stroke-current"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
            <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
          </svg>
          Design screens
        </span>
        <span className="pointer-events-none absolute -left-[3.5px] -top-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="pointer-events-none absolute -right-[3.5px] -top-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="pointer-events-none absolute -bottom-[3.5px] -left-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
        <span className="pointer-events-none absolute -bottom-[3.5px] -right-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />

        <div className="max-w-xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F24E1E]">
            SCREEN GALLERY
          </span>
          <h2
            id="case-study-prototype-title"
            className="mt-2 text-[24px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2] sm:text-[30px]"
          >
            {title}
          </h2>
          <p className="mt-2 text-[14px] leading-[1.65] text-[#4b4b50] dark:text-[#c9c8c5]">
            {description}
          </p>
          <p className="mt-2 text-[12px] text-[#85858b] dark:text-[#a1a1aa]">
            Explore each screen in order, with separate device flows where available.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {screenFlows.map((flow) => (
              <span
                key={flow.label}
                className="rounded-full border border-black/10 bg-[var(--bg3)] px-3 py-1 text-[11px] font-medium text-[#4b4b50] dark:border-white/10 dark:text-[#c9c8c5]"
              >
                {flow.label} · {flow.screens.length}
              </span>
            ))}
          </div>
          <button
            ref={openButtonRef}
            type="button"
            onClick={() => setViewer({ flowIndex: 0, screenIndex: 0 })}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[7px] bg-[#F24E1E] px-4 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#d94319] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]"
          >
            <Images aria-hidden="true" className="h-4 w-4" />
            View design screens
          </button>
        </div>

        {availablePrototypes.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {availablePrototypes.map(({ device, href }) => {
            const { label, icon: Icon } = deviceDetails[device];
            const className =
              "inline-flex min-w-[190px] items-center gap-3 rounded-[7px] border border-black/10 bg-[var(--bg3)] px-4 py-3 text-left transition-colors dark:border-white/10";
            const content = (
              <>
                <Icon
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#F24E1E]"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                    {label}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[#85858b] dark:text-[#a1a1aa]">
                    Open in Figma
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#85858b]"
                />
              </>
            );

            return (
              <a
                key={device}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open ${label}`}
                className={`${className} hover:border-[#F24E1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]`}
              >
                {content}
              </a>
            );
          })}
          </div>
        )}
      </section>

      {viewer && activeFlow && activeScreen && (
        <div
          onClick={() => setViewer(null)}
          className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="screen-viewer-title"
            onClick={(event) => event.stopPropagation()}
            className="flex h-[min(90dvh,900px)] w-full max-w-7xl flex-col gap-3 overflow-hidden rounded-2xl border border-white/40 p-3 shadow-2xl sm:gap-4 sm:p-5"
            style={{ backgroundColor: cardBg }}
          >
            <header className="flex shrink-0 items-start justify-between gap-4 text-[#202024]">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-black/55 sm:text-[11px]">
                  {projectTitle} <span aria-hidden="true">·</span> {activeFlow.label}
                </p>
                <h2
                  id="screen-viewer-title"
                  className="mt-1 truncate text-base font-bold tracking-[-0.02em] sm:text-lg"
                >
                  {activeScreen.label}
                </h2>
                <p
                  aria-live="polite"
                  className="mt-0.5 text-[11px] font-medium text-black/55"
                >
                  Screen {viewer.screenIndex + 1} of {activeFlow.screens.length}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setViewer(null)}
                aria-label="Close screen viewer"
                className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg border border-black/10 bg-white/45 px-3 py-2 text-xs font-semibold text-[#202024] transition-colors hover:bg-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202024]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
                Close
              </button>
            </header>

            {screenFlows.length > 1 && (
              <nav
                aria-label="Screen flows"
                className="flex shrink-0 flex-wrap gap-2"
              >
                {screenFlows.map((flow, index) => (
                  <button
                    key={flow.label}
                    type="button"
                    aria-pressed={viewer.flowIndex === index}
                    onClick={() =>
                      setViewer({ flowIndex: index, screenIndex: 0 })
                    }
                    className={`inline-flex min-h-9 items-center justify-center rounded-full border px-3.5 py-1.5 text-center text-[11px] font-semibold leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202024] ${
                      viewer.flowIndex === index
                        ? "border-[#F24E1E] bg-[#F24E1E] text-white shadow-sm"
                        : "border-black/10 bg-white/35 text-[#35353a] hover:border-black/20 hover:bg-white/65"
                    }`}
                  >
                    {flow.label} · {flow.screens.length}
                  </button>
                ))}
              </nav>
            )}

            <div className="relative min-h-0 flex-1 overflow-hidden rounded-xl border border-black/10 bg-white/20">
              <Image
                src={activeScreen.image}
                alt={`${projectTitle} — ${activeScreen.label}`}
                fill
                sizes="(min-width: 1280px) 84vw, 94vw"
                className="object-contain p-2 sm:p-4"
              />
              <button
                type="button"
                onClick={() =>
                  setViewer((current) => moveScreen(current, screenFlows, -1))
                }
                disabled={viewer.screenIndex === 0}
                aria-label="Previous screen"
                className="absolute left-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/80 text-[#202024] shadow-md backdrop-blur-sm transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202024] sm:left-4"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setViewer((current) => moveScreen(current, screenFlows, 1))
                }
                disabled={viewer.screenIndex === activeFlow.screens.length - 1}
                aria-label="Next screen"
                className="absolute right-2 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-black/10 bg-white/80 text-[#202024] shadow-md backdrop-blur-sm transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#202024] sm:right-4"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
