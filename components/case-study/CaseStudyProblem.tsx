"use client";

import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyProblemProps = {
  problem: {
    number: string;
    title: string;
    description: string;
    challengeTitle: string;
    challengeDesc: string;
    pillars: string[];
    painPoints?: string[];
  };
};

export default function CaseStudyProblem({ problem }: CaseStudyProblemProps) {
  return (
    <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        The Problem · Design Challenge
      </span>

      {/* 4 corner handles */}
      <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Problem */}
        <ScrollReveal direction="up" className="lg:col-span-6 flex flex-col gap-3">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
            DESIGN CHALLENGE
          </span>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
            {problem.title}
          </h2>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#4b4b50] dark:text-[#c9c8c5] pt-1">
            {problem.description}
          </p>
          {problem.painPoints && problem.painPoints.length > 0 && (
            <ul className="flex flex-col gap-2 pt-3">
              {problem.painPoints.map((painPoint) => (
                <li
                  key={painPoint}
                  className="flex items-start gap-2 text-[14px] leading-[1.5] text-[#4b4b50] dark:text-[#c9c8c5]"
                >
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#F24E1E]" />
                  {painPoint}
                </li>
              ))}
            </ul>
          )}
        </ScrollReveal>

        {/* Right: Challenge & Clean Pillars */}
        <ScrollReveal direction="up" delay={80} className="lg:col-span-6 flex flex-col gap-4">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#85858b] dark:text-[#a1a1aa]">
            {problem.challengeTitle}
          </span>
          <p className="text-[19px] sm:text-[21px] font-bold leading-[1.38] text-[#121214] dark:text-[#f5f4f2]">
            {problem.challengeDesc}
          </p>

          <div className="flex flex-col gap-2.5 pt-3 mt-1 border-t border-black/10 dark:border-white/10">
            {problem.pillars.map((pillar) => (
              <div
                key={pillar}
                className="p-3.5 rounded-[6px] bg-[var(--bg3)] border border-black/5 dark:border-white/10 flex items-center justify-between gap-4"
              >
                <p className="text-[14px] sm:text-[15px] font-semibold text-[#121214] dark:text-[#f5f4f2]">
                  {pillar}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
