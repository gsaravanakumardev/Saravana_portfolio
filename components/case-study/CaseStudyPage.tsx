"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { CaseStudyData } from "@/types";
import { getProjectHref } from "@/data/case-studies";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyOverview from "./CaseStudyOverview";
import CaseStudyProblem from "./CaseStudyProblem";
import CaseStudyHighlight from "./CaseStudyHighlight";
import CaseStudyStory from "./CaseStudyStory";
import CaseStudyDesignSystem from "./CaseStudyDesignSystem";
import CaseStudyPrototype from "./CaseStudyPrototype";
import CaseStudyNavigation from "./CaseStudyNavigation";

type CaseStudyPageProps = {
  data: CaseStudyData;
  onBackToWorks?: () => void;
  onSelectProject?: (slug: string) => void;
};

export default function CaseStudyPage({
  data,
  onBackToWorks,
  onSelectProject,
}: CaseStudyPageProps) {
  const router = useRouter();
  const handleBackToWorks = onBackToWorks ?? (() => router.push("/work"));
  const handleSelectProject =
    onSelectProject ?? ((slug: string) => router.push(getProjectHref(slug)));
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });

    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const currentProgress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [data.meta.slug]);

  return (
    <article className="min-h-full bg-[var(--bg)] text-[var(--ink)] py-10 px-4 w-full">
      {/* Reading progress bar */}
      <div
        className="fixed top-12 left-0 right-0 h-[2px] bg-[#0D99FF] z-30 transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto flex flex-col gap-14">
        <CaseStudyHero meta={data.meta} onBackToWorks={handleBackToWorks} />

        <CaseStudyOverview overview={data.overview} />
        {data.highlight && <CaseStudyHighlight highlight={data.highlight} />}
        <CaseStudyProblem problem={data.problem} />
        <CaseStudyStory story={data.story} />
        <CaseStudyDesignSystem designSystem={data.designSystem} />
        <CaseStudyPrototype
          title={data.results.title}
          description={data.results.impactDesc}
          prototypes={data.prototypes}
        />

        {/* Navigation & Continue Exploring */}
        <CaseStudyNavigation
          continueExploring={data.continueExploring}
          onSelectProject={handleSelectProject}
        />
      </div>
    </article>
  );
}
