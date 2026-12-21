"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { JourneyBranch } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";
import type { DesignScreenFlow } from "@/data/design-screen-flows";

type CaseStudyJourneyProps = {
  cardBg: string;
  screenFlows: DesignScreenFlow[];
  journey: {
    tag: string;
    title: string;
    note?: string;
    bg: string;
    branches?: JourneyBranch[];
  };
};

const AUTOPLAY_MS = 2000;

const CONTROL =
  "inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#121214] transition-colors hover:border-[#0D99FF] hover:text-[#0D99FF] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0D99FF] dark:border-white/15 dark:text-[#f5f4f2]";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function screenTitle(label: string) {
  return label
    .replace(/\b(?:step|screen)\s*\d+\b/gi, "")
    .replace(/\b\d+(?:\.\d+)?\b/g, "")
    .replace(/\s*[·•|]\s*/g, " · ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function CaseStudyJourney({
  cardBg,
  journey,
  screenFlows,
}: CaseStudyJourneyProps) {
  const mobileScreens = screenFlows
    .filter((flow) => /mobile/i.test(flow.label))
    .flatMap((flow) => flow.screens);
  const screens =
    mobileScreens.length > 0 ? mobileScreens : screenFlows[0]?.screens ?? [];

  const trackRef = useRef<HTMLDivElement>(null);
  const [perPage, setPerPage] = useState(5);
  const [page, setPage] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [inView, setInView] = useState(false);
  const prefersReducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const pageCount = Math.max(1, Math.ceil(screens.length / perPage));
  const paused = !playing || hovered || focused || touching || !inView;

  // Screen size ku etha maari ethana screens kaatanum
  useEffect(() => {
    const large = window.matchMedia("(min-width: 1024px)");
    const medium = window.matchMedia("(min-width: 768px)");
    const update = () => {
      setPerPage(large.matches ? 5 : medium.matches ? 3 : 2);
      setPage(0);
      trackRef.current?.scrollTo({ left: 0 });
    };
    update();
    large.addEventListener("change", update);
    medium.addEventListener("change", update);
    return () => {
      large.removeEventListener("change", update);
      medium.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.4 }
    );
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (index + pageCount) % pageCount;
      const item = track.children[next * perPage] as HTMLElement | undefined;
      if (!item) return;
      track.scrollTo({
        left: item.offsetLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    },
    [pageCount, perPage, prefersReducedMotion]
  );

  useEffect(() => {
    if (paused || pageCount <= 1) return;
    const timeout = window.setTimeout(() => goTo(page + 1), AUTOPLAY_MS);
    return () => window.clearTimeout(timeout);
  }, [goTo, page, pageCount, paused]);

  // Swipe / trackpad scroll pannaalum indicator sync aagum
  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const atEnd =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
    const current = atEnd
      ? pageCount - 1
      : Math.round(track.scrollLeft / (track.clientWidth + gap));
    setPage(Math.min(current, pageCount - 1));
  };

  return (
    <section
      className="group relative rounded-[6px] border border-black/10 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] dark:border-white/10 sm:p-10 md:p-12"
      style={{ backgroundColor: cardBg }}
    >
      <style>{`@keyframes journey-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>

      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        Journey · {journey.tag}
      </span>

      {/* 4 corner handles */}
      {[
        "-top-[3.5px] -left-[3.5px]",
        "-top-[3.5px] -right-[3.5px]",
        "-bottom-[3.5px] -left-[3.5px]",
        "-bottom-[3.5px] -right-[3.5px]",
      ].map((position) => (
        <span
          key={position}
          className={`absolute ${position} w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}
        />
      ))}

      {/* Title left, controls right */}
      <ScrollReveal direction="up" className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
          {journey.title}
        </h2>
        {pageCount > 1 && (
          <div className="ml-auto flex gap-2">
            <button type="button" className={CONTROL} onClick={() => setPlaying((value) => !value)} aria-label={playing ? "Pause autoplay" : "Start autoplay"}>
              {playing ? <Pause aria-hidden="true" size={15} /> : <Play aria-hidden="true" size={15} />}
            </button>
            <button type="button" className={CONTROL} onClick={() => goTo(page - 1)} aria-label="Previous screens">
              <ArrowLeft aria-hidden="true" size={16} />
            </button>
            <button type="button" className={CONTROL} onClick={() => goTo(page + 1)} aria-label="Next screens">
              <ArrowRight aria-hidden="true" size={16} />
            </button>
          </div>
        )}
      </ScrollReveal>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Mobile screens"
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        <div
          ref={trackRef}
          tabIndex={0}
          onScroll={handleScroll}
          onFocus={(e) => setFocused(e.currentTarget.matches(":focus-visible"))}
          onBlur={() => setFocused(false)}
          onTouchStart={() => setTouching(true)}
          onTouchEnd={() => setTouching(false)}
          onTouchCancel={() => setTouching(false)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            goTo(page + (e.key === "ArrowRight" ? 1 : -1));
          }}
          className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0D99FF] md:gap-4 [&::-webkit-scrollbar]:hidden"
        >
          {screens.map((screen) => {
            const title = screenTitle(screen.label);
            return (
              <figure
                key={screen.image}
                className="flex min-w-0 shrink-0 basis-[calc((100%-0.75rem)/2)] snap-start flex-col gap-2.5 md:basis-[calc((100%-2rem)/3)] lg:basis-[calc((100%-4rem)/5)]"
              >
                <div className="relative aspect-[9/16] overflow-hidden">
                  <Image
                    src={screen.image}
                    alt={`${title} mobile screen`}
                    fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 768px) 28vw, 44vw"
                    className="object-contain"
                  />
                </div>
                <figcaption className="text-center text-[13px] font-semibold leading-snug text-[#121214] dark:text-[#f5f4f2]">
                  {title}
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Progress indicator: fill mudinja udane next page */}
        {pageCount > 1 && (
          <nav className="mx-auto mt-5 flex max-w-[320px] gap-1.5" aria-label="Choose screens">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goTo(index)}
                className="flex-1 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0D99FF]"
                aria-label={`Show page ${index + 1} of ${pageCount}`}
                aria-current={index === page ? "page" : undefined}
              >
                <span className="block h-[3px] overflow-hidden rounded-full bg-black/10 dark:bg-white/15">
                  {index === page && (
                    <span
                      className="block h-full origin-left bg-[#0D99FF]"
                      style={{
                        animationName: playing && !prefersReducedMotion ? "journey-fill" : "none",
                        animationDuration: `${AUTOPLAY_MS}ms`,
                        animationTimingFunction: "linear",
                        animationFillMode: "forwards",
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                </span>
              </button>
            ))}
          </nav>
        )}
      </div>

      {journey.note && (
        <p className="text-[13px] text-[#85858b] dark:text-[#a1a1aa] pt-5 mt-5 border-t border-black/10 dark:border-white/10 leading-relaxed">
          {journey.note}
        </p>
      )}

      {journey.branches && journey.branches.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-black/10 pt-6 dark:border-white/10 md:grid-cols-3">
          {journey.branches.map((branch) => (
            <section
              key={branch.label}
              className="rounded-[6px] border border-black/10 bg-[var(--bg3)] p-4 dark:border-white/10"
            >
              <h3 className="text-[13px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                {branch.label}
              </h3>
              <ul className="mt-3 flex flex-col gap-2">
                {branch.path.map((step) => (
                  <li
                    key={`${branch.label}-${step}`}
                    className="flex items-start gap-2 text-[13px] leading-[1.5] text-[#4b4b50] dark:text-[#c9c8c5]"
                  >
                    {step}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </section>
  );
}