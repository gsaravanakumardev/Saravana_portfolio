"use client";

import type { MouseEventHandler } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/common/ScrollReveal";

const STATS = [
  { val: "3+", label: "Years of experience" },
  { val: "3", label: "Roles" },
  { val: "2", label: "Companies" },
];

const HANDLES = [
  "-top-[3.5px] -left-[3.5px]",
  "-top-[3.5px] -right-[3.5px]",
  "-bottom-[3.5px] -left-[3.5px]",
  "-bottom-[3.5px] -right-[3.5px]",
];

function FrameLabel({ text }: { text: string }) {
  return (
    <span
      aria-hidden="true"
      className="absolute bottom-[calc(100%+6px)] left-0 inline-flex select-none items-center gap-1.5 text-[11px] font-medium text-[#85858b] transition-colors hover:text-[#F24E1E] group-hover:text-[#F24E1E] dark:text-[#8f8e8b]"
    >
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.5">
        <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
        <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
      </svg>
      {text}
    </span>
  );
}

type HeroSectionProps = {
  onViewWork?: () => void;
};

export default function HeroSection({ onViewWork }: HeroSectionProps) {
  const handleViewWork: MouseEventHandler<HTMLAnchorElement> | undefined = onViewWork
    ? (event) => {
        if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          event.preventDefault();
          onViewWork();
        }
      }
    : undefined;

  return (
    <div className="flex flex-col gap-16">
      <section
        aria-labelledby="hero-title"
        className="group relative isolate rounded-[6px] border border-black/10 bg-[var(--bg2)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] dark:border-white/10"
      >
      {/* Canvas dot grid, fades out toward the text side */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[6px]">
        <div
          className="absolute inset-0 text-black/[0.09] dark:text-white/[0.09]"
          style={{
            backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
            backgroundSize: "20px 20px",
            WebkitMaskImage: "linear-gradient(to left, black 0%, transparent 60%)",
            maskImage: "linear-gradient(to left, black 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Figma-style frame label + corner handles */}
      <FrameLabel text="Header · Home (01)" />
      {HANDLES.map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute ${pos} h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100`}
        />
      ))}

      {/* Top: left content + right image */}
      <div className="grid md:min-h-[520px] md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:min-h-[580px]">
        {/* Left content */}
        <div className="relative z-10 flex flex-col justify-center px-6 pb-10 pt-8 sm:px-10 sm:pt-10 lg:px-14 lg:py-14">
          <ScrollReveal direction="up" delay={50} className="flex flex-col gap-6">
            {/* Availability */}
            <p className="inline-flex w-fit items-center gap-2.5 rounded-full border border-black/10 px-3.5 py-1.5 text-[12.5px] font-medium text-[#4b4b50] dark:border-white/10 dark:text-[#c9c8c5]">
              <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_0_3px_rgba(34,197,94,0.2)] motion-safe:animate-pulse" />
              Open to Product Designer and Design Technologist roles
            </p>

            {/* Name + role */}
            <div className="flex flex-col gap-5">
              <h1
                id="hero-title"
                className="text-[clamp(44px,5.6vw,72px)] font-extrabold leading-[0.98] tracking-[-0.05em] text-[#121214] [text-wrap:balance] dark:text-[#f5f4f2]"
              >
                Saravanakumar G
              </h1>
              <div className="flex flex-col gap-1.5">
                <p className="text-[clamp(18px,2vw,26px)] font-medium leading-[1.25] tracking-[-0.015em] text-[#4b4b50] dark:text-[#c9c8c5]">
                  UI/UX Designer and Design Technologist
                </p>
                <p className="text-[13px] text-[#85858b] dark:text-[#8f8e8b]">
                  Based in Chennai. Available in Bangalore, Hyderabad and remote.
                </p>
              </div>
            </div>

            {/* Intro */}
            <p className="max-w-[50ch] text-[17px] leading-[1.65] text-[#4b4b50] [text-wrap:pretty] dark:text-[#c9c8c5] sm:text-[18px]">
              Product designer with a software engineering background. I take ideas from research and wireframes to Figma
              prototypes, design systems, and production-ready React and Tailwind, with usability and accessibility built in.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/work"
                onClick={handleViewWork}
                data-cur="See work"
                className="inline-flex items-center rounded-[6px] bg-[#F24E1E] px-6 py-3 text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(242,78,30,0.45)] transition-[background-color,transform] duration-200 hover:bg-[#DC414D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F24E1E] motion-safe:hover:-translate-y-px"
              >
                View my work
              </Link>
              <a
                href="/docs/Saravanan%20Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-cur="Resume"
                className="inline-flex items-center gap-2 rounded-[6px] border border-black/15 px-6 py-3 text-[14px] font-semibold text-[#121214] transition-colors duration-200 hover:border-black/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF] dark:border-white/15 dark:text-[#f5f4f2] dark:hover:border-white/60"
              >
                Download resume
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Right image: stands on the stats line */}
        <div className="relative mx-auto h-[300px] w-full max-w-[320px] md:mx-0 md:h-auto md:max-w-none">
          <ScrollReveal direction="up" delay={120} className="absolute inset-0 lg:pt-10">
            <Image
              src="/images/profile/homeherov1.png"
              alt="Portrait of Saravanakumar G"
              width={5844}
              height={6450}
              loading="eager"
              className="h-full w-full rounded-br-[6px] object-contain object-bottom md:object-right-bottom"
              sizes="(max-width: 767px) 90vw, 40vw"
            />
          </ScrollReveal>
        </div>
      </div>

      </section>

      <section
        aria-label="Career statistics"
        className="group relative rounded-[6px] border border-black/10 bg-[var(--bg2)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] dark:border-white/10"
      >
        <FrameLabel text="Stats · Home (03)" />
        {HANDLES.map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={`pointer-events-none absolute ${pos} h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100`}
          />
        ))}
        <dl className="relative z-10 grid grid-cols-3 divide-x divide-black/10 dark:divide-white/10">
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1.5 px-4 py-5 sm:px-10 sm:py-7 lg:px-14">
              <dt className="text-[12px] text-[#85858b] dark:text-[#8f8e8b] sm:text-[13px]">{s.label}</dt>
              <dd className="text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums text-[#121214] dark:text-[#f5f4f2] sm:text-[34px]">
                {s.val}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}