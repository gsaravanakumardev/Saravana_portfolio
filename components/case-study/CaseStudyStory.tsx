import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyStoryProps = {
  story: {
    title: string;
    paragraphs: [string, string, string];
  };
};

export default function CaseStudyStory({ story }: CaseStudyStoryProps) {
  return (
    <section
      aria-labelledby="case-study-story-title"
      className="group relative rounded-[6px] border border-black/10 bg-[var(--bg2)] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] dark:border-white/10 sm:p-10 md:p-12"
    >
      <span className="absolute left-0 bottom-[calc(100%+6px)] inline-flex items-center gap-1.5 text-[11px] font-medium text-[#85858b] transition-colors group-hover:text-[#F24E1E] dark:text-[#8f8e8b]">
        <svg
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 fill-none stroke-current"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        Project Story
      </span>
      <span className="pointer-events-none absolute -left-[3.5px] -top-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute -right-[3.5px] -top-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute -bottom-[3.5px] -left-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute -bottom-[3.5px] -right-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <ScrollReveal direction="up" className="mb-7 max-w-3xl">
        <h2
          id="case-study-story-title"
          className="text-[26px] font-extrabold leading-[1.18] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2] sm:text-[32px]"
        >
          {story.title}
        </h2>
      </ScrollReveal>

      <div className="grid gap-5 border-t border-black/10 pt-6 dark:border-white/10 md:grid-cols-3 md:gap-8">
        {story.paragraphs.map((paragraph, index) => (
          <ScrollReveal key={paragraph} direction="up" delay={index * 70}>
            <p className="text-[15px] leading-[1.7] text-[#4b4b50] dark:text-[#c9c8c5] sm:text-[16px]">
              {paragraph}
            </p>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
