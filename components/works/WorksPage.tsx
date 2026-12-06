"use client";

import { projects } from "@/data/projects";
import WorksHeader from "./WorksHeader";
import WorksCard from "./WorksCard";

type WorksPageProps = {
  onSelectProject?: (slug: string) => void;
};

export default function WorksPage({ onSelectProject }: WorksPageProps) {
  return (
    <div className="min-h-full bg-[var(--bg)] text-[var(--ink)] py-10 px-4 w-full">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">

        {/* ── Frame 1: Header Frame ── */}
        <section className="group relative bg-[var(--bg2)] rounded-[6px] border border-black/10 dark:border-white/10 p-6 sm:p-10 md:p-12 transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] dark:text-[#8f8e8b] group-hover:text-[#F24E1E] transition-colors select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="1.5">
              <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
              <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
            </svg>
            Header · Works (0{projects.length})
          </span>

          <span className="absolute -top-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -top-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -left-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <span className="absolute -bottom-[3.5px] -right-[3.5px] w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

          <WorksHeader totalCount={projects.length} />
        </section>

        {/* ── Individual Project Frames Grid: Each work card is its own frame ── */}
        <section aria-label="Selected Works Grid" className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            {projects.map((project, index) => (
              <WorksCard
                key={project.slug}
                project={project}
                index={index}
                onSelectProject={onSelectProject}
              />
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
