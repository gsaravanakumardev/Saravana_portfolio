"use client";

import { projects } from "@/data/projects";
import { getProjectUrlSlug } from "@/data/case-studies";
import WorksCard from "@/components/works/WorksCard";

type NextProjectItem = {
  slug: string;
  caseStudyLabel: string;
  title: string;
  tagline: string;
  image: string;
  bg: string;
};

type CaseStudyNavigationProps = {
  continueExploring: NextProjectItem[];
  onSelectProject?: (slug: string) => void;
};

export default function CaseStudyNavigation({
  continueExploring,
  onSelectProject,
}: CaseStudyNavigationProps) {
  const exploreProjects = continueExploring.map((item, idx) => {
    const existing = projects.find(
      (p) => getProjectUrlSlug(p.slug) === getProjectUrlSlug(item.slug)
    );
    if (existing) return existing;
    return {
      slug: item.slug,
      number: `0${idx + 1}`,
      name: item.title,
      label: "Case Study",
      category: "SELECTED WORK",
      year: "YEAR · 2026",
      tagline: item.tagline,
      tool: "Figma",
      bg: item.bg,
      image: item.image,
    };
  });

  return (
    <div className="flex flex-col gap-8 w-full pt-4">
      {/* Header for next explore */}
      <div className="flex items-end justify-between px-1 pt-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#85858b] dark:text-[#a1a1aa] mb-1">
            CONTINUE EXPLORING
          </p>
          <h2 className="text-[26px] sm:text-[32px] font-extrabold leading-[1.18] tracking-[-0.03em] text-[#121214] dark:text-[#f5f4f2]">
            Another problem. A new perspective.
          </h2>
        </div>
      </div>

      {/* 2 Next Project Cards — consistent Figma Frame hierarchy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
        {exploreProjects.map((project, idx) => (
          <WorksCard
            key={project.slug}
            project={project}
            index={idx}
            onSelectProject={onSelectProject}
            showProjectNumber={false}
            showProjectYear={false}
          />
        ))}
      </div>
    </div>
  );
}
