"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { MouseEvent } from "react";
import { Project } from "@/types";
import { getProjectHref } from "@/data/case-studies";
import ScrollReveal from "@/components/common/ScrollReveal";

type WorksCardProps = {
  project: Project;
  index: number;
  onSelectProject?: (slug: string) => void;
  showProjectNumber?: boolean;
  showProjectYear?: boolean;
};

export default function WorksCard({
  project,
  index,
  onSelectProject,
  showProjectNumber = true,
  showProjectYear = true,
}: WorksCardProps) {
  const handleSelect = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      onSelectProject &&
      event.button === 0 &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.shiftKey &&
      !event.altKey
    ) {
      event.preventDefault();
      onSelectProject(project.slug);
    }
  };
  return (
    <ScrollReveal delay={index * 80} duration={500} direction="up" className="pt-6">
      {/* Each individual work card is its own standalone Figma Frame artboard */}
      <Link
        href={getProjectHref(project.slug)}
        data-cur="Open case"
        data-project-card
        onClick={handleSelect}
        aria-label={`View ${project.name} case study`}
        className="group relative block bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-5 sm:p-6 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_-10px_rgba(0,0,0,0.15)] cursor-pointer text-left no-underline text-inherit focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]"
      >
        {/* Figma frame label above each work card */}
        <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
          <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
            <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
            <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
          </svg>
          {showProjectNumber && `${project.number} · `}{project.name} · {project.label}
        </span>

        {/* 4 corner selection handles on hover */}
        <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

        {/* Visual Mockup Container inside the frame */}
        <div
          className="relative h-[300px] sm:h-[340px] rounded-[4px] p-4 sm:p-5 flex flex-col justify-between overflow-hidden border border-black/5 dark:border-white/5 transition-all duration-300"
          style={{ backgroundColor: project.bg }}
        >
          {/* Top badges */}
          <div className="flex justify-between items-center text-[11px] font-semibold text-[#242a25]/80 z-10">
            {showProjectNumber && (
              <span className="font-mono text-xs px-2 py-0.5 rounded-[4px] bg-white/70 dark:bg-black/50 backdrop-blur-sm border border-black/5">
                {project.number}
              </span>
            )}
            <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-[4px] bg-white/70 dark:bg-black/50 backdrop-blur-sm border border-black/5">
              {project.category}
            </span>
          </div>

          {/* Centered mockup image with smooth hover lift */}
          <div className="relative flex-1 min-h-0 w-full overflow-hidden flex items-center justify-center pt-2">
            <Image
              src={project.image}
              alt={project.name}
              width={640}
              height={500}
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04] group-hover:-translate-y-2"
              sizes="(min-width: 1024px) 45vw, 92vw"
            />
          </div>
        </div>

        {/* Meta details */}
        <div className="flex flex-col gap-2 pt-4">
          <div className="flex justify-between items-center text-[11px] text-[#85858b] dark:text-[#8f8e8b] uppercase tracking-wider font-medium">
            <span className="font-semibold text-[#4b4b50] dark:text-[#c9c8c5]">{project.label}</span>
            {showProjectYear && <span>{project.year}</span>}
          </div>

          <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#121214] dark:text-[#f5f4f2] transition-colors group-hover:text-[#F24E1E]">
            {project.name}
          </h3>

          <p className="text-[14px] text-[#4b4b50] dark:text-[#c9c8c5] leading-[1.5] min-h-[42px]">
            {project.tagline}
          </p>

          <div className="flex justify-between items-center pt-3 border-t border-black/10 dark:border-white/10 mt-1">
            <span className="text-[11px] font-mono text-[#85858b] dark:text-[#8f8e8b]">
              Tool · {project.tool}
            </span>
            <span className="text-[12px] font-semibold text-[#121214] dark:text-[#f5f4f2] flex items-center gap-1 group-hover:text-[#F24E1E] group-hover:underline transition-colors">
              Open case study
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </ScrollReveal>
  );
}
