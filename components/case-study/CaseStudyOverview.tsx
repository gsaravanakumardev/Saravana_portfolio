"use client";

import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyOverviewProps = {
  overview: {
    number: string;
    heading: string;
    description: string;
    note?: string;
    evidence?: string[];
  };
};

export default function CaseStudyOverview({ overview }: CaseStudyOverviewProps) {
  return (
    <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        Overview · Project Scope
      </span>

      {/* 4 corner handles */}
      <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <ScrollReveal direction="up" className="lg:col-span-5 flex flex-col gap-2.5">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
            PROJECT OVERVIEW
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] text-[#121214] dark:text-[#f5f4f2] whitespace-pre-line tracking-[-0.025em]">
            {overview.heading}
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={80} className="lg:col-span-7 flex flex-col gap-4">
          <p className="text-[17px] sm:text-[18px] leading-[1.65] text-[#35353a] dark:text-[#d4d4d8]">
            {overview.description}
          </p>
          {overview.note && (
            <p className="text-[13px] text-[#85858b] dark:text-[#a1a1aa] leading-relaxed pt-3 border-t border-black/10 dark:border-white/10">
              {overview.note}
            </p>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}
