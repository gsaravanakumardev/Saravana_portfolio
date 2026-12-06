"use client";

import Image from "next/image";
import { AlertCircle, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { CaseStudyMetric, EdgeCaseItem } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyResultsProps = {
  results: {
    number: string;
    title: string;
    description: string;
    impactLabel: string;
    impactDesc: string;
    metrics?: CaseStudyMetric[];
    previewImages?: { image: string; label: string }[];
  };
  reflection: {
    number: string;
    title: string;
    description: string;
    edgeCases?: EdgeCaseItem[];
  };
};

export default function CaseStudyResults({
  results,
  reflection,
}: CaseStudyResultsProps) {
  return (
    <div className="flex flex-col gap-14 w-full">
      {/* Frame 09: Recovery With a Clear Resolution */}
      <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {/* Frame Tag */}
        <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
            <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
            <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
          </svg>
          09 · Impact · Results &amp; Measured Resolution
        </span>

        {/* 4 corner handles */}
        <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Resolution Narrative + Balanced Impact Callout */}
          <ScrollReveal direction="up" className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
              {results.number} / MEASURABLE IMPACT
            </span>
            <h2 className="text-[28px] sm:text-[34px] font-extrabold leading-[1.16] tracking-[-0.03em] text-[#121214] dark:text-[#f5f4f2]">
              {results.title}
            </h2>
            <p className="text-[16px] sm:text-[18px] leading-[1.65] text-[#35353a] dark:text-[#d4d4d8]">
              {results.description}
            </p>

            {/* Tasteful balanced outcome box instead of harsh green highlight */}
            <div className="p-5 rounded-[8px] bg-[var(--bg3)] border-l-[3px] border-l-emerald-500 border-y border-r border-black/10 dark:border-white/10 flex flex-col gap-1.5 mt-1">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wider uppercase text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {results.impactLabel}
              </span>
              <p className="text-[15px] sm:text-[16px] text-[#121214] dark:text-[#f5f4f2] font-semibold leading-relaxed">
                {results.impactDesc}
              </p>
            </div>
          </ScrollReveal>

          {/* Right: Outcome Metrics + Supporting UI Screens */}
          <ScrollReveal direction="up" delay={120} className="lg:col-span-5 flex flex-col gap-4">
            {results.metrics && results.metrics.length > 0 && (
              <div className="grid grid-cols-3 gap-3">
                {results.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-[8px] bg-[var(--bg3)] border border-black/10 dark:border-white/10 flex flex-col gap-0.5"
                  >
                    <span className="text-[20px] sm:text-[22px] font-extrabold text-[#F24E1E]">
                      {m.value}
                    </span>
                    <span className="text-[12px] font-semibold text-[#121214] dark:text-[#f5f4f2] leading-snug">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {results.previewImages && results.previewImages.length > 0 && (
              <div className="p-4 rounded-[8px] bg-[var(--bg3)] border border-black/10 dark:border-white/10 flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#85858b] dark:text-[#a1a1aa]">
                  FINAL RESOLUTION SCREENS
                </span>
                <div className="grid grid-cols-3 gap-3">
                  {results.previewImages.map((img) => (
                    <div key={img.image + img.label} className="flex flex-col items-center gap-1.5">
                      <div className="w-full rounded-[6px] overflow-hidden border border-black/5 dark:border-white/10 bg-[var(--bg2)] p-1.5">
                        <Image
                          src={img.image}
                          alt={img.label}
                          width={180}
                          height={360}
                          className="w-full h-auto object-contain"
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-[#35353a] dark:text-[#d4d4d8] text-center">
                        {img.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </ScrollReveal>
        </div>
      </section>

      {/* Frame 10: Edge Cases & Key Learnings */}
      <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
        {/* Frame Tag */}
        <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
            <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
            <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
          </svg>
          10 · Reflection · Edge Cases &amp; Learnings
        </span>

        {/* 4 corner handles */}
        <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        <ScrollReveal direction="up" className="flex flex-col gap-3 max-w-3xl">
          <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
            {reflection.number} / KEY LEARNINGS &amp; EDGE CASES
          </span>
          <h3 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
            {reflection.title}
          </h3>
          <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#35353a] dark:text-[#d4d4d8]">
            {reflection.description}
          </p>
        </ScrollReveal>

        {reflection.edgeCases && reflection.edgeCases.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 mt-7 border-t border-black/10 dark:border-white/10">
            {reflection.edgeCases.map((ec, idx) => (
              <ScrollReveal
                key={ec.scenario}
                delay={idx * 70}
                direction="up"
                className="p-5 rounded-[8px] bg-[var(--bg3)] border border-black/10 dark:border-white/10 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[15px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                    {ec.scenario}
                  </span>
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded-[5px] bg-[var(--bg2)] border border-black/10 dark:border-white/10 text-[#85858b] dark:text-[#a1a1aa]">
                    Case 0{idx + 1}
                  </span>
                </div>

                <div className="flex items-start gap-2 text-[13px] text-[#4b4b50] dark:text-[#c9c8c5]">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-[#121214] dark:text-[#f5f4f2]">Friction:</strong> {ec.friction}
                  </span>
                </div>

                <div className="flex items-start gap-2 text-[13px] text-[#121214] dark:text-[#f5f4f2] pt-2 border-t border-black/5 dark:border-white/10">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-emerald-600 dark:text-emerald-400">Recovery:</strong>{" "}
                    <ArrowRight className="w-3 h-3 inline mx-0.5 opacity-60" /> {ec.recovery}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
