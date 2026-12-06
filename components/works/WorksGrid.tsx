"use client";

import { Project } from "@/types";
import WorksCard from "./WorksCard";

type WorksGridProps = {
  projects: Project[];
  onSelectProject: (slug: string) => void;
};

export default function WorksGrid({
  projects,
  onSelectProject,
}: WorksGridProps) {
  return (
    <section
      aria-label="Selected Works Grid"
      className="w-full"
    >
      <div className="pt-8 w-full grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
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
  );
}
