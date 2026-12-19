"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjectHref } from "@/data/case-studies";
import { projects } from "@/data/projects";
import ScrollReveal from "@/components/common/ScrollReveal";
import Hero from "./Hero";

type HomePageProps = {
  onViewWork?: () => void;
};

export default function HomePage({ onViewWork }: HomePageProps) {
  return (
    <div className="min-h-full bg-[var(--bg)] text-[var(--ink)] py-10 px-4 w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">

       <Hero />
        {/* ── Section Header: Not a giant box, just clean section title ── */}
        <div className="flex items-end justify-between px-1">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-widest text-[#85858b] dark:text-[#8f8e8b] mb-1">PORTFOLIO</p>
            <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2]">
              Selected Work
            </h3>
          </div>
          <Link
            href="/work"
            onClick={onViewWork ? (e) => { e.preventDefault(); onViewWork(); } : undefined}
            className="text-[13px] font-semibold text-[#85858b] dark:text-[#8f8e8b] hover:text-[#F24E1E] transition-colors flex items-center gap-1.5"
          >
            View all 5 works <ArrowUpRight className="w-4 h-4 inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* ── EACH WORK CARD IS ITS OWN INDIVIDUAL FIGMA FRAME ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
          {projects.map((p, index) => {
            const href = getProjectHref(p.slug);
            return (
            <ScrollReveal key={p.slug} delay={index * 80} duration={500} direction="up" className="pt-6">
              <Link
                href={href}
                data-cur="Open case"
                aria-label={`View ${p.name} case study`}
                className="group relative block bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-5 sm:p-6 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_-10px_rgba(0,0,0,0.15)] cursor-pointer text-left no-underline text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]"
              >
                {/* Individual Figma frame label */}
                <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
                    <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
                    <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
                  </svg>
                  {p.number} · {p.name} · {p.label}
                </span>

                {/* 4 corner handles */}
                <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                {/* Mockup area */}
                <div
                  className="relative h-[260px] sm:h-[300px] rounded-[4px] p-5 flex flex-col justify-between overflow-hidden border border-black/5 dark:border-white/5 transition-all duration-300"
                  style={{ backgroundColor: p.bg }}
                >
                  <div className="flex justify-between items-center text-[11px] font-semibold text-[#242a25]/80 z-10">
                    <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-white/70 dark:bg-black/50 backdrop-blur-sm border border-black/5">
                      {p.number}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-[4px] bg-white/70 dark:bg-black/50 backdrop-blur-sm border border-black/5">
                      {p.category}
                    </span>
                  </div>

                  <div className="relative flex-1 min-h-0 w-full overflow-hidden flex items-center justify-center pt-2">
                    <Image
                      src={p.image}
                      alt={p.name}
                      width={640}
                      height={500}
                      className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-translate-y-2"
                      sizes="(min-width: 1024px) 45vw, 92vw"
                    />
                  </div>
                </div>

                {/* Card meta */}
                <div className="flex flex-col gap-2 pt-4">
                  <div className="flex justify-between items-center text-[11px] text-[#85858b] dark:text-[#8f8e8b] uppercase tracking-wider font-medium">
                    <span className="font-semibold text-[#4b4b50] dark:text-[#c9c8c5]">{p.label}</span>
                    <span className="font-mono">{p.tool}</span>
                  </div>

                  <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#121214] dark:text-[#f5f4f2] transition-colors group-hover:text-[#F24E1E]">
                    {p.name}
                  </h3>

                  <p className="text-[14px] text-[#4b4b50] dark:text-[#c9c8c5] leading-[1.5] min-h-[42px]">
                    {p.tagline}
                  </p>

                  <div className="flex justify-between items-center pt-3 border-t border-black/10 dark:border-white/10 mt-1">
                    <span className="text-[11px] font-mono text-[#85858b] dark:text-[#8f8e8b]">
                      Explore case
                    </span>
                    <span className="text-[12px] font-semibold text-[#121214] dark:text-[#f5f4f2] flex items-center gap-1 group-hover:text-[#F24E1E] group-hover:underline transition-colors">
                      View case study
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </ScrollReveal>
            );
          })}
        </div>

        {/* ── Frame 3: Experience Snapshot ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-8 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Experience · Snapshot · 1440
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest text-[#85858b] dark:text-[#8f8e8b] mb-1">CURRENT ROLE</p>
              <h4 className="text-[17px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                Design Technologist @ DesignPettai
              </h4>
              <p className="text-[13px] text-[#4b4b50] dark:text-[#c9c8c5] mt-0.5">
                Oct 2024 – Present · Web &amp; mobile interfaces with Figma &amp; modern front-end
              </p>
            </div>
            <div className="flex items-center gap-2 border border-black/10 dark:border-white/10 px-4 py-2 rounded-[7px]">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[12px] font-semibold text-[#4b4b50] dark:text-[#c9c8c5]">Available for work</span>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
