"use client";

import { ScreenAnalysis } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyResearchProps = {
  research: {
    number: string;
    title: string;
    note?: string;
    insights: ScreenAnalysis[];
  };
};

export default function CaseStudyResearch({ research }: CaseStudyResearchProps) {
  return (
    <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        05 · Research · Research &amp; Insights
      </span>

      {/* 4 corner handles */}
      <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Title block */}
        <ScrollReveal direction="up" className="lg:col-span-5 flex flex-col gap-3">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
            {research.number}
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2] whitespace-pre-line">
            {research.title}
          </h2>
          {research.note && (
            <p className="text-[14px] text-[#85858b] dark:text-[#a1a1aa] leading-relaxed pt-3 border-t border-black/10 dark:border-white/10">
              {research.note}
            </p>
          )}
        </ScrollReveal>

        {/* Clean minimal insight cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {research.insights.map((insight, idx) => (
            <ScrollReveal
              key={insight.title}
              delay={idx * 70}
              direction="up"
              className="p-5 rounded-[6px] border border-black/10 dark:border-white/10 bg-[var(--bg3)] flex flex-col gap-1.5 hover:border-[#0D99FF] transition-colors"
            >
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F24E1E]">
                {insight.number} · {insight.label}
              </span>
              <p className="text-[17px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                {insight.title}
              </p>
              <p className="text-[14px] leading-[1.6] text-[#4b4b50] dark:text-[#c9c8c5]">
                {insight.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
