"use client";

import ScrollReveal from "@/components/common/ScrollReveal";

type WorksHeaderProps = {
  totalCount?: number;
};

export default function WorksHeader({ totalCount = 5 }: WorksHeaderProps) {
  return (
    <div className="flex flex-col gap-5 pb-8 border-b border-black/10 dark:border-white/10">
      {/* Top micro nav */}
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider text-[#85858b] dark:text-[#8f8e8b]">
        <span className="font-semibold text-[#121214] dark:text-[#f5f4f2]">PORTFOLIO / PRODUCT DESIGN</span>
        <span className="text-[#85858b] dark:text-[#8f8e8b]">
          Works ({String(totalCount).padStart(2, "0")})
        </span>
      </div>

      <ScrollReveal direction="up" delay={50}>
        <div className="flex flex-col gap-3">
          <p className="text-[11px] font-mono tracking-widest uppercase text-[#85858b] dark:text-[#8f8e8b]">
            SELECTED WORK / 01—{String(totalCount).padStart(2, "0")}
          </p>
          <h1 className="text-[clamp(32px,5vw,56px)] font-extrabold leading-[1.08] text-[#121214] dark:text-[#f5f4f2] tracking-[-0.03em]">
            Thoughtful design. Everyday impact.
          </h1>
          <div className="flex flex-wrap justify-between items-end gap-6 pt-1 text-[#4b4b50] dark:text-[#c9c8c5]">
            <p className="text-[17px] sm:text-[19px] leading-[1.5] max-w-xl">
              Five explorations in making the everyday a little clearer, calmer and more human.
            </p>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#85858b] dark:text-[#8f8e8b] leading-[1.6]">
              PRODUCT THINKING
              <br />
              END-TO-END EXPERIENCES
            </p>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
