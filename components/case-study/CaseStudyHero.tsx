"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { MouseEvent } from "react";
import { CaseStudyMeta } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";
import CaseStudyShowcase from "./CaseStudyShowcase";

type CaseStudyHeroProps = {
  meta: CaseStudyMeta;
  onBackToWorks?: () => void;
};

export default function CaseStudyHero({
  meta,
  onBackToWorks,
}: CaseStudyHeroProps) {
  const handleBackToWorks = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      onBackToWorks &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onBackToWorks();
    }
  };

  const inferredPlatform =
    meta.platform ||
    (meta.category.toUpperCase().includes("RESPONSIVE")
      ? "Responsive experience"
      : "Mobile experience");

  const cleanCategory = meta.category.replace(/^\d+\s*\/\s*/, "");

  return (
    <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-5 sm:p-8 lg:p-10 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        Hero · {meta.title}
      </span>

      {/* 4 corner handles */}
      <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      {/* Top Nav */}
      <nav className="flex justify-between items-center text-[12px] font-semibold pb-4 border-b border-black/10 dark:border-white/10 mb-6">
        <Link
          href="/work"
          onClick={handleBackToWorks}
          className="inline-flex items-center gap-1.5 text-[#121214] dark:text-[#f5f4f2] hover:text-[#F24E1E] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF] rounded-[4px] px-1 py-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All works</span>
        </Link>
        <span className="text-[#85858b] dark:text-[#a1a1aa] text-[11px] font-semibold tracking-wider uppercase">
          CASE STUDY · {meta.year}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <ScrollReveal direction="up" delay={50} className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-col gap-2.5">
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
              {cleanCategory}
            </span>
            <h1 className="text-[clamp(42px,5vw,64px)] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#121214] dark:text-[#f5f4f2]">
              {meta.title}
            </h1>
            <p className="text-[19px] sm:text-[22px] font-bold leading-[1.3] text-[#121214] dark:text-[#f5f4f2] whitespace-pre-line">
              {meta.subtitle}
            </p>
          </div>

          <p className="max-w-xl text-[15px] sm:text-[16px] text-[#4b4b50] dark:text-[#c9c8c5] leading-[1.6]">
            {meta.tagline}
          </p>
        </ScrollReveal>

        <div className="lg:col-span-7">
          <CaseStudyShowcase
            heroImage={meta.heroImage}
            heroImageAlt={meta.heroImageAlt}
            cardBg={meta.cardBg}
          />
        </div>
      </div>

      <ScrollReveal direction="up" delay={120}>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-4 pt-5 mt-6 border-t border-black/10 dark:border-white/10">
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#85858b] dark:text-[#a1a1aa]">
              ROLE
            </p>
            <p className="text-[13px] sm:text-[14px] font-bold text-[#121214] dark:text-[#f5f4f2]">{meta.role}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#85858b] dark:text-[#a1a1aa]">
              TIMELINE
            </p>
            <p className="text-[13px] sm:text-[14px] font-bold text-[#121214] dark:text-[#f5f4f2]">{meta.timeline}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#85858b] dark:text-[#a1a1aa]">
              PLATFORM
            </p>
            <p className="text-[13px] sm:text-[14px] font-bold text-[#121214] dark:text-[#f5f4f2]">{inferredPlatform}</p>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#85858b] dark:text-[#a1a1aa]">
              TOOLS
            </p>
            <p className="text-[13px] sm:text-[14px] font-bold text-[#121214] dark:text-[#f5f4f2]">{meta.tools}</p>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
