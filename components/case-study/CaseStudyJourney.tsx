"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JourneyBranch, JourneyStep } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyJourneyProps = {
  journey: {
    tag: string;
    title: string;
    note?: string;
    bg: string;
    steps: JourneyStep[];
    branches?: JourneyBranch[];
  };
};

export default function CaseStudyJourney({ journey }: CaseStudyJourneyProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const activeStep = journey.steps[activeStepIndex];

  const showStep = (index: number) => {
    if (index < 0 || index >= journey.steps.length || index === activeStepIndex) {
      return;
    }

    setDirection(index > activeStepIndex ? "next" : "previous");
    setActiveStepIndex(index);
  };

  return (
    <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
      {/* Frame Tag */}
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
        <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        06 · Journey · {journey.tag}
      </span>

      {/* 4 corner handles */}
      <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <ScrollReveal direction="up" className="flex flex-col gap-2 mb-6">
        <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#F24E1E]">
          06 / {journey.tag}
        </span>
        <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
          {journey.title}
        </h2>
      </ScrollReveal>

      <div className="journey-carousel" aria-label="User journey steps">
        {activeStep && (
          <div
            key={`${activeStep.number}-${activeStep.title}`}
            className={`journey-carousel__slide is-${direction}`}
            aria-live="polite"
            style={{ backgroundColor: journey.bg }}
          >
            <span className="journey-carousel__number">
              06.{activeStepIndex + 1}
            </span>
            <div className="journey-carousel__copy">
              <h3>{activeStep.title}</h3>
              {activeStep.detail && <p>{activeStep.detail}</p>}
              {activeStep.isDecision && (
                <span className="journey-carousel__decision">Decision point</span>
              )}
            </div>
          </div>
        )}

        <div className="journey-carousel__controls">
          <button
            type="button"
            className="journey-carousel__button"
            onClick={() => showStep(activeStepIndex - 1)}
            disabled={activeStepIndex === 0}
            aria-label="Previous journey step"
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Previous
          </button>

          <nav className="journey-carousel__progress" aria-label="Choose a journey step">
            {journey.steps.map((step, index) => (
              <button
                key={`${step.number}-${step.title}`}
                type="button"
                onClick={() => showStep(index)}
                className={`journey-carousel__dot${index === activeStepIndex ? " is-active" : ""}`}
                aria-label={`Go to step 06.${index + 1}: ${step.title}`}
                aria-current={index === activeStepIndex ? "step" : undefined}
              />
            ))}
          </nav>

          <span className="journey-carousel__count" aria-live="polite">
            06.{activeStepIndex + 1} / 06.{journey.steps.length}
          </span>

          <button
            type="button"
            className="journey-carousel__button"
            onClick={() => showStep(activeStepIndex + 1)}
            disabled={journey.steps.length === 0 || activeStepIndex === journey.steps.length - 1}
            aria-label="Next journey step"
          >
            Next
            <ArrowRight aria-hidden="true" size={16} />
          </button>
        </div>
      </div>

      {journey.note && (
        <p className="text-[13px] text-[#85858b] dark:text-[#a1a1aa] pt-5 mt-5 border-t border-black/10 dark:border-white/10 leading-relaxed">
          {journey.note}
        </p>
      )}
    </section>
  );
}
