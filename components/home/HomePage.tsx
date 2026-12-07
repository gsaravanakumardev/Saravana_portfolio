"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjectHref } from "@/data/case-studies";
import ScrollReveal from "@/components/common/ScrollReveal";

type HomePageProps = {
  onViewWork?: () => void;
};

export default function HomePage({ onViewWork }: HomePageProps) {
  const projects = [
    { slug: "civic-voice", num: "01", name: "Civic Voice", cat: "CIVIC TECH", label: "Mobile app", bg: "#e8e5fc", image: "/images/projects/civic-voice/d230b.png", tagline: "Making neighbourhood issues impossible to ignore.", tool: "Figma" },
    { slug: "curl-diary", num: "02", name: "Curl Diary", cat: "PERSONAL CARE", label: "Mobile app", bg: "#f3e9d9", image: "/images/projects/curl-diary/7aea8.png", tagline: "A little daily care. A better relationship with your curls.", tool: "Figma" },
    { slug: "mart", num: "03", name: "Mart", cat: "E-COMMERCE", label: "Responsive web", bg: "#ffe4d9", image: "/images/projects/mart/9ba3e.png", tagline: "Turning uncertain orders into confident decisions.", tool: "Figma" },
    { slug: "medislot", num: "04", name: "Medislot", cat: "HEALTHCARE", label: "Mobile app", bg: "#def0f4", image: "/images/projects/medislot/cf873.png", tagline: "Less searching. More confidence in finding care.", tool: "Figma" },
  ];

  return (
    <div className="min-h-full bg-[var(--bg)] text-[var(--ink)] py-10 px-4 w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">

        {/* ── Frame 1: Hero Canvas (Figma Artboard) ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-14 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          {/* Frame tag */}
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Home · 1440
          </span>

          {/* Corner selection handles */}
          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            {/* Left Content */}
            <ScrollReveal direction="up" delay={50} className="flex-1 flex flex-col gap-6 max-w-3xl py-2">
              {/* Big Editorial Name in Plus Jakarta Sans */}
              <div>
                <h1 className="text-[clamp(40px,6.5vw,78px)] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#121214] dark:text-[#f5f4f2]">
                  Saravana Kumar
                </h1>
                <h2 className="text-[clamp(26px,3.8vw,44px)] font-semibold leading-[1.15] tracking-[-0.025em] text-[#4b4b50] dark:text-[#c9c8c5] mt-1 flex flex-wrap items-baseline gap-3">
                  <span className="text-[#F24E1E]">UI/UX &amp; Product Designer</span>
                </h2>
                <span className="mt-3 inline-flex items-center gap-2 text-[12px] text-[#85858b] dark:text-[#8f8e8b]">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_0_3px_rgba(34,197,94,0.2)]" />
                  Open to full-time roles · Remote across India
                </span>
              </div>

              {/* Copy */}
              <p className="text-[17px] sm:text-[19px] leading-[1.55] text-[#4b4b50] dark:text-[#c9c8c5] max-w-xl">
                I&apos;m a UI/UX and product designer and Design Technologist based in Tirunelveli, India. My software development background and React.js skills help me connect thoughtful design with implementation.
              </p>

              {/* CTAs */}
              <div className="flex items-center gap-3 flex-wrap pt-2">
                <Link
                  href="/work"
                  onClick={
                    onViewWork
                      ? (event) => {
                          if (
                            event.button === 0 &&
                            !event.metaKey &&
                            !event.ctrlKey &&
                            !event.shiftKey &&
                            !event.altKey
                          ) {
                            event.preventDefault();
                            onViewWork();
                          }
                        }
                      : undefined
                  }
                  data-cur="See work"
                  className="inline-flex items-center gap-2 bg-[#F24E1E] hover:bg-[#DC414D] text-white text-[13px] font-semibold px-6 py-3 rounded-[7px] transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  See the work
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href="/docs/Saravanan Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cur="Resume"
                  className="inline-flex items-center gap-2 border border-black/15 dark:border-white/15 hover:border-black/60 dark:hover:border-white/60 text-[#121214] dark:text-[#f5f4f2] text-[13px] font-semibold px-6 py-3 rounded-[7px] transition-all duration-200 hover:-translate-y-0.5"
                >
                  Resume
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                </a>
              </div>

              {/* Stats Bar */}
              <div className="flex items-center gap-8 pt-4 border-t border-black/10 dark:border-white/10 mt-2">
                {[
                  { val: "2+", label: "Years Exp." },
                  { val: "5+", label: "Case Studies" },
                  { val: "2", label: "Companies" },
                ].map((s, i, arr) => (
                  <div key={s.label} className="flex items-center gap-8">
                    <div>
                      <p className="text-[24px] font-bold text-[#121214] dark:text-[#f5f4f2] tracking-[-0.02em]">{s.val}</p>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#85858b] dark:text-[#8f8e8b]">{s.label}</p>
                    </div>
                    {i < arr.length - 1 && <div className="w-px h-8 bg-black/10 dark:bg-white/10" />}
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Right: Hero Photo — responsive, natural height */}
            <ScrollReveal direction="up" delay={120} className="flex-shrink-0 w-80 md:w-[420px] lg:w-[500px] hidden md:block">
              <div className="relative rounded-[8px] overflow-hidden">
                <Image
                  src="/images/profile/homehero.png"
                  alt="Portrait of Saravana Kumar"
                  width={480}
                  height={600}
                  className="w-full h-auto object-cover transition-all duration-700"
                  sizes="(max-width: 768px) 0vw, (max-width: 1200px) 320px, 384px"
                />
              </div>
            </ScrollReveal>
          </div>
        </section>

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
                  {p.num} · {p.name} · {p.label}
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
                      {p.num}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-[4px] bg-white/70 dark:bg-black/50 backdrop-blur-sm border border-black/5">
                      {p.cat}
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
