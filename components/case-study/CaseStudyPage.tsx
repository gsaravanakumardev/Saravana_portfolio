"use client";

import { useEffect, useState } from "react";
import { CaseStudyData } from "@/types";
import CaseStudyHero from "./CaseStudyHero";
import CaseStudyOverview from "./CaseStudyOverview";
import CaseStudyProblem from "./CaseStudyProblem";
import CaseStudyHighlight from "./CaseStudyHighlight";
import CaseStudyResearch from "./CaseStudyResearch";
import CaseStudyJourney from "./CaseStudyJourney";
import CaseStudyStrategy from "./CaseStudyStrategy";
import CaseStudyStory from "./CaseStudyStory";
import CaseStudyDesignSystem from "./CaseStudyDesignSystem";
import CaseStudyResults from "./CaseStudyResults";
import CaseStudyNavigation from "./CaseStudyNavigation";
import type { DesignScreenFlow } from "@/data/design-screen-flows";

type CaseStudyPageProps = {
  data: CaseStudyData;
  screenFlows: DesignScreenFlow[];
  onBackToWorks?: () => void;
  onSelectProject?: (slug: string) => void;
};

export default function CaseStudyPage({
  data,
  screenFlows,
  onBackToWorks,
  onSelectProject,
}: CaseStudyPageProps) {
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
        <CaseStudyHero meta={data.meta} onBackToWorks={onBackToWorks} />

        <CaseStudyOverview overview={data.overview} />
        {data.highlight && <CaseStudyHighlight highlight={data.highlight} />}
        <CaseStudyProblem problem={data.problem} />
        <CaseStudyResearch research={data.research} />
        <CaseStudyJourney
          key={data.meta.slug}
          cardBg={data.meta.cardBg}
          journey={data.journey}
          screenFlows={screenFlows}
        />
        <CaseStudyStrategy strategy={data.strategy} />
        <CaseStudyStory story={data.story} />
        <CaseStudyDesignSystem designSystem={data.designSystem} />
        <CaseStudyResults
          cardBg={data.meta.cardBg}
          screenFlows={screenFlows}
          results={data.results}
          reflection={data.reflection}
        />

        {/* Navigation & Continue Exploring */}
        <CaseStudyNavigation
          continueExploring={data.continueExploring}
          onSelectProject={onSelectProject}
        />
      </div>
    </article>
  );
}
