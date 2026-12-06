import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";

type PrototypeDevice = "mobile" | "desktop";

type CaseStudyPrototypeProps = {
  title: string;
  description: string;
  prototypes: {
    devices: PrototypeDevice[];
    mobile?: string;
    desktop?: string;
  };
};

const deviceDetails: Record<
  PrototypeDevice,
  { label: string; icon: typeof Smartphone }
> = {
  mobile: { label: "Mobile prototype", icon: Smartphone },
  desktop: { label: "Desktop prototype", icon: Monitor },
};

export default function CaseStudyPrototype({
  title,
  description,
  prototypes,
}: CaseStudyPrototypeProps) {
  return (
    <section
      aria-labelledby="case-study-prototype-title"
      className="group relative flex flex-col gap-6 rounded-[6px] border border-black/10 bg-[var(--bg2)] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] dark:border-white/10 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10"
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
        Project Outcome
      </span>
      <span className="pointer-events-none absolute -left-[3.5px] -top-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute -right-[3.5px] -top-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute -bottom-[3.5px] -left-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />
      <span className="pointer-events-none absolute -bottom-[3.5px] -right-[3.5px] h-[7px] w-[7px] border-[1.5px] border-[#0D99FF] bg-[var(--bg2)] opacity-0 transition-opacity group-hover:opacity-100" />

      <div className="max-w-xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F24E1E]">
          PROJECT OUTCOME
        </span>
        <h2
          id="case-study-prototype-title"
          className="mt-2 text-[24px] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#121214] dark:text-[#f5f4f2] sm:text-[30px]"
        >
          {title}
        </h2>
        <p className="mt-2 text-[14px] leading-[1.65] text-[#4b4b50] dark:text-[#c9c8c5]">
          {description}
        </p>
        <p className="mt-2 text-[12px] text-[#85858b] dark:text-[#a1a1aa]">
          Explore the interactive prototype.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        {prototypes.devices.map((device) => {
          const { label, icon: Icon } = deviceDetails[device];
          const href = prototypes[device];
          const className =
            "inline-flex min-w-[190px] items-center gap-3 rounded-[7px] border border-black/10 bg-[var(--bg3)] px-4 py-3 text-left transition-colors dark:border-white/10";
          const content = (
            <>
              <Icon
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-[#F24E1E]"
              />
              <span className="min-w-0 flex-1">
                <span className="block text-[13px] font-bold text-[#121214] dark:text-[#f5f4f2]">
                  {label}
                </span>
                <span className="mt-0.5 block text-[11px] text-[#85858b] dark:text-[#a1a1aa]">
                  {href ? "Open in Figma" : "Link coming soon"}
                </span>
              </span>
              {href && (
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#85858b]"
                />
              )}
            </>
          );

          return href ? (
            <a
              key={device}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${label}`}
              className={`${className} hover:border-[#F24E1E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]`}
            >
              {content}
            </a>
          ) : (
            <button
              key={device}
              type="button"
              disabled
              aria-label={`${label}, link coming soon`}
              className={`${className} cursor-not-allowed opacity-75`}
            >
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}
