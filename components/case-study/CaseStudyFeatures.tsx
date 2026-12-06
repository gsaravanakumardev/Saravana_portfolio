"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Maximize2,
  Sparkles,
  TrendingUp,
  X,
  XCircle,
} from "lucide-react";
import { CaseStudyMetric, FeatureFigure, FeatureSection } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";
import { S } from "@/data/sectionLabels";

type CaseStudyFeaturesProps = {
  intro: {
    number: string;
    title: string;
    subtitle: string;
    metrics?: CaseStudyMetric[];
  };
  features: FeatureSection[];
};

const statusBadgeConfig: Record<
  NonNullable<FeatureFigure["status"]>,
  { label: string; className: string; cardTint: string }
> = {
  confirmed: {
    label: "Confirmed",
    className:
      "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    cardTint: "border-emerald-500/30 bg-emerald-500/[0.04]",
  },
  cancelled: {
    label: "Cancelled",
    className:
      "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
    cardTint: "border-rose-500/30 bg-rose-500/[0.04]",
  },
  rescheduled: {
    label: "Rescheduled",
    className:
      "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    cardTint: "border-amber-500/30 bg-amber-500/[0.04]",
  },
  delivered: {
    label: "Delivered",
    className:
      "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
    cardTint: "border-blue-500/30 bg-blue-500/[0.04]",
  },
  decision: {
    label: "Decision Point",
    className:
      "bg-[#F24E1E]/15 text-[#F24E1E] border-[#F24E1E]/30",
    cardTint: "border-[#F24E1E]/30 bg-[#F24E1E]/[0.04]",
  },
  active: {
    label: "Active Flow",
    className:
      "bg-[#0D99FF]/15 text-[#0D99FF] border-[#0D99FF]/30",
    cardTint: "border-[#0D99FF]/30 bg-[#0D99FF]/[0.04]",
  },
};

export default function CaseStudyFeatures({
  intro,
  features,
}: CaseStudyFeaturesProps) {
  const [lightbox, setLightbox] = useState<{
    figures: FeatureFigure[];
    index: number;
    sectionTitle: string;
  } | null>(null);

  const defaultMetrics: CaseStudyMetric[] = [
    { value: `${features.length} Flows`, label: "End-to-end UX journeys", detail: "Structured step progression" },
    {
      value: `${features.reduce((sum, f) => sum + f.figures.length, 0)} Screens`,
      label: "High-fidelity screens",
      detail: "Designed & annotated",
    },
    { value: "100%", label: "Loop closure", detail: "Every action confirms next step" },
  ];

  const metrics = intro.metrics && intro.metrics.length > 0 ? intro.metrics : defaultMetrics;

  return (
    <>
      <div className="flex flex-col gap-14 w-full">
        {/* Intro Header Frame */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          {/* Frame Tag */}
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            07 · Solution · Final Interface &amp; Outcomes
          </span>

          {/* 4 corner handles */}
          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <ScrollReveal direction="up" className="flex flex-col gap-3">
            <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
              {intro.number} / FINAL INTERFACE
            </span>
            <h2 className="text-[30px] sm:text-[38px] md:text-[46px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#121214] dark:text-[#f5f4f2]">
              {intro.title}
            </h2>
            <p className="text-[17px] sm:text-[18px] text-[#35353a] dark:text-[#d4d4d8] leading-[1.65] max-w-3xl">
              {intro.subtitle}
            </p>
          </ScrollReveal>

          {/* Measurable Outcomes Strip */}
          <div className={`grid grid-cols-1 sm:grid-cols-2 ${metrics.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"} gap-4 pt-6 mt-7 border-t border-black/10 dark:border-white/10`}>
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-[8px] bg-[var(--bg3)] border border-black/10 dark:border-white/10 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[24px] sm:text-[28px] font-extrabold tracking-[-0.02em] text-[#F24E1E]">
                    {metric.value}
                  </span>
                  <TrendingUp className="w-4 h-4 text-[#0D99FF]" />
                </div>
                <p className="text-[14px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                  {metric.label}
                </p>
                {metric.detail && (
                  <p className="text-[12px] text-[#4b4b50] dark:text-[#c9c8c5]">
                    {metric.detail}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Each Feature is its own standalone Figma Artboard Frame */}
        {features.map((feature, featureIdx) => {
          const subLabel = S.featureSubLabel(featureIdx);
          const hasStateComparison = feature.figures.some((f) => Boolean(f.uxImpact));

          return (
            <section
              key={feature.number}
              className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
            >
              {/* Frame Tag */}
              <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
                  <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
                  <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
                </svg>
                {subLabel} · Feature Flow · {feature.title}
              </span>

              {/* 4 corner handles */}
              <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

              <div className="flex flex-col gap-8">
                {/* Consistent Header Row across all feature flows */}
                <ScrollReveal
                  direction="up"
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start pb-6 border-b border-black/10 dark:border-white/10"
                >
                  <div className="lg:col-span-5 flex flex-col gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
                      {subLabel} / {feature.title}
                    </span>
                    <h3 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
                      {feature.heading}
                    </h3>
                  </div>

                  <div className="lg:col-span-7 flex flex-col gap-3">
                    <p className="text-[16px] sm:text-[17px] leading-[1.65] text-[#35353a] dark:text-[#d4d4d8]">
                      {feature.description}
                    </p>
                    {feature.callout && (
                      <div className="p-3.5 rounded-[7px] bg-[#0D99FF]/[0.07] border border-[#0D99FF]/25 flex items-start gap-2.5">
                        <GitBranch className="w-4 h-4 text-[#0D99FF] shrink-0 mt-0.5" />
                        <p className="text-[13px] sm:text-[14px] font-semibold text-[#121214] dark:text-[#f5f4f2] leading-snug">
                          {feature.callout}
                        </p>
                      </div>
                    )}
                  </div>
                </ScrollReveal>

                {/* Optional Before / After Comparison */}
                {feature.comparison && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-[8px] border border-rose-500/25 bg-rose-500/[0.05] flex flex-col gap-2.5">
                      <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400">
                        <XCircle className="w-4 h-4 shrink-0" />
                        <span className="text-[12px] font-bold uppercase tracking-wider">
                          {feature.comparison.beforeTitle}
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        {feature.comparison.beforePoints.map((pt) => (
                          <li key={pt} className="text-[14px] text-[#35353a] dark:text-[#d4d4d8] flex items-start gap-2">
                            <span className="text-rose-500 font-bold">×</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 rounded-[8px] border border-emerald-500/25 bg-emerald-500/[0.05] flex flex-col gap-2.5">
                      <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span className="text-[12px] font-bold uppercase tracking-wider">
                          {feature.comparison.afterTitle}
                        </span>
                      </div>
                      <ul className="space-y-1.5">
                        {feature.comparison.afterPoints.map((pt) => (
                          <li key={pt} className="text-[14px] text-[#121214] dark:text-[#f5f4f2] font-medium flex items-start gap-2">
                            <span className="text-emerald-500 font-bold">✓</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Spacious Screen Gallery (Larger screens + zoom + step/state differentiation) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
                  {feature.figures.map((fig, figIdx) => {
                    const statusStyle = fig.status ? statusBadgeConfig[fig.status] : null;
                    const cardFrameClass = hasStateComparison && statusStyle
                      ? `p-4 rounded-[8px] border ${statusStyle.cardTint}`
                      : "p-3 sm:p-4 rounded-[8px] border border-black/10 dark:border-white/10 bg-[var(--bg3)]/50";

                    return (
                      <ScrollReveal
                        key={fig.image + fig.number}
                        delay={figIdx * 70}
                        direction="up"
                        className={`flex flex-col justify-between gap-4 group/fig transition-all hover:border-[#0D99FF] ${cardFrameClass}`}
                      >
                        {/* Top Step / State Indicator Row */}
                        <div className="flex items-center justify-between gap-2 w-full">
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2 py-0.5 rounded-[5px] bg-[#F24E1E]/10 text-[#F24E1E] border border-[#F24E1E]/20">
                            {fig.number}
                            {figIdx < feature.figures.length - 1 && !hasStateComparison && (
                              <ArrowRight className="w-3 h-3 opacity-70" />
                            )}
                          </span>

                          {statusStyle ? (
                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-[5px] border ${statusStyle.className}`}>
                              {statusStyle.label}
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium text-[#85858b] dark:text-[#a1a1aa]">
                              Screen {figIdx + 1}/{feature.figures.length}
                            </span>
                          )}
                        </div>

                        {/* Large Clear Mobile Screenshot with Click-to-Zoom */}
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              figures: feature.figures,
                              index: figIdx,
                              sectionTitle: feature.heading,
                            })
                          }
                          aria-label={`Inspect ${fig.label} screen`}
                          className="relative w-full flex items-center justify-center transition-all duration-300 group-hover/fig:-translate-y-1.5 cursor-zoom-in focus:outline-none"
                        >
                          <div className="relative drop-shadow-[0_14px_26px_rgba(0,0,0,0.12)] group-hover/fig:drop-shadow-[0_20px_34px_rgba(0,0,0,0.18)]">
                            <Image
                              src={fig.image}
                              alt={fig.label}
                              width={400}
                              height={840}
                              className="w-full max-w-[290px] sm:max-w-[300px] h-auto object-contain mx-auto"
                              sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 85vw"
                            />
                          </div>
                          <span className="absolute bottom-2 right-2 opacity-0 group-hover/fig:opacity-100 transition-opacity inline-flex items-center gap-1 px-2 py-1 rounded-[5px] bg-black/75 text-white text-[10px] font-semibold">
                            <Maximize2 className="w-3 h-3" /> Zoom
                          </span>
                        </button>

                        {/* Screen Label & Clear Explanation */}
                        <figcaption className="flex flex-col gap-1 pt-2 border-t border-black/10 dark:border-white/10 text-left">
                          <span className="text-[15px] font-bold text-[#121214] dark:text-[#f5f4f2] tracking-tight">
                            {fig.label}
                          </span>
                          {fig.caption && (
                            <p className="text-[13px] leading-[1.5] text-[#4b4b50] dark:text-[#c9c8c5]">
                              {fig.caption}
                            </p>
                          )}
                          {fig.uxImpact && (
                            <p className="text-[12px] leading-[1.5] font-medium text-[#121214] dark:text-[#e4e4e7] flex items-start gap-1.5 pt-1">
                              <Sparkles className="w-3.5 h-3.5 text-[#F24E1E] shrink-0 mt-0.5" />
                              <span>{fig.uxImpact}</span>
                            </p>
                          )}
                        </figcaption>
                      </ScrollReveal>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Interactive Screen Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Inspect UI Screen"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-[100] bg-black/88 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between text-white"
          >
            <div>
              <p className="text-[11px] uppercase tracking-wider text-white/60">
                {lightbox.sectionTitle}
              </p>
              <p className="text-[16px] font-bold">
                {lightbox.figures[lightbox.index].number} ·{" "}
                {lightbox.figures[lightbox.index].label}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[7px] bg-white/10 hover:bg-white/20 text-white text-[12px] font-semibold transition-colors"
            >
              <X className="w-4 h-4" /> Close
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl h-[74vh] flex items-center justify-center gap-4"
          >
            <button
              type="button"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index:
                          (prev.index - 1 + prev.figures.length) %
                          prev.figures.length,
                      }
                    : null
                )
              }
              aria-label="Previous screen"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="relative h-full flex-1 flex items-center justify-center">
              <Image
                src={lightbox.figures[lightbox.index].image}
                alt={lightbox.figures[lightbox.index].label}
                fill
                className="object-contain"
                sizes="90vw"
              />
            </div>

            <button
              type="button"
              onClick={() =>
                setLightbox((prev) =>
                  prev
                    ? {
                        ...prev,
                        index: (prev.index + 1) % prev.figures.length,
                      }
                    : null
                )
              }
              aria-label="Next screen"
              className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {lightbox.figures[lightbox.index].caption && (
            <p
              onClick={(e) => e.stopPropagation()}
              className="text-[14px] text-white/90 max-w-xl text-center"
            >
              {lightbox.figures[lightbox.index].caption}
            </p>
          )}
        </div>
      )}
    </>
  );
}
