"use client";

import Image from "next/image";
import { FeatureFigure } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyHighlightProps = {
  highlight?: {
    tag: string;
    title: string;
    description?: string;
    bg?: string;
    figures?: FeatureFigure[];
  };
};

export default function CaseStudyHighlight({ highlight }: CaseStudyHighlightProps) {
  if (!highlight) return null;

  return (
    <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        Highlight · {highlight.tag}
      </span>

      {/* 4 corner handles */}
      <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <ScrollReveal direction="up" className="flex flex-col gap-2.5">
        <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
          {highlight.tag}
        </span>
        <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
          {highlight.title}
        </h2>
        {highlight.description && (
          <p className="text-[15px] sm:text-[16px] text-[#4b4b50] dark:text-[#c9c8c5] leading-relaxed max-w-3xl pt-1">
            {highlight.description}
          </p>
        )}
      </ScrollReveal>

      {highlight.figures && highlight.figures.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-6 mt-6 border-t border-black/10 dark:border-white/10">
          {highlight.figures.map((fig) => (
            <figure key={fig.image} className="flex flex-col items-center gap-3 group/fig text-center">
              <div className="w-full flex items-center justify-center transition-all duration-300 group-hover/fig:-translate-y-1.5 drop-shadow-[0_10px_20px_rgba(0,0,0,0.08)]">
                <Image
                  src={fig.image}
                  alt={fig.label}
                  width={320}
                  height={680}
                  className="w-full max-w-[260px] h-auto object-contain"
                />
              </div>
              <figcaption className="flex items-center justify-center gap-2 pt-1">
                <span className="text-[13px] sm:text-[14px] font-semibold text-[#121214] dark:text-[#f5f4f2]">
                  {fig.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}
