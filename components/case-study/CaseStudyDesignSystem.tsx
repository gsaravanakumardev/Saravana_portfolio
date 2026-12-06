"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { ColorSwatch } from "@/types";
import ScrollReveal from "@/components/common/ScrollReveal";

type CaseStudyDesignSystemProps = {
  designSystem: {
    number: string;
    title: string;
    note: string;
    colors: ColorSwatch[];
    font: {
      name: string;
      weights: string;
    };
    rhythm: {
      title: string;
      description: string;
    };
    tokensNote?: string;
  };
};

/** Picks black or white text depending on how light the swatch is. */
function readableOn(hex: string): "#121214" | "#ffffff" {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = h.split("").map((c) => c + c).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return "#ffffff";
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#121214" : "#ffffff";
}

const handle =
  "absolute w-[7px] h-[7px] bg-[var(--bg2)] border-[1.5px] border-[#0D99FF] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none";

export default function CaseStudyDesignSystem({
  designSystem,
}: CaseStudyDesignSystemProps) {
  const [feedback, setFeedback] = useState<{
    hex: string;
    status: "copied" | "failed";
  } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copyColor = async (hex: string) => {
    let status: "copied" | "failed" = "copied";
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      status = "failed";
    }
    setFeedback({ hex, status });
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setFeedback(null), 1800);
  };

  const { title, note, colors, font, rhythm, tokensNote } = designSystem;

  return (
    <section className="group relative rounded-[6px] border border-black/10 bg-[var(--bg2)] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-300 hover:ring-[1.5px] hover:ring-[#0D99FF] sm:p-10 md:p-12 dark:border-white/10">
      {/* Figma frame tag */}
      <span className="absolute bottom-[calc(100%+6px)] left-0 inline-flex select-none items-center gap-1.5 text-[11px] font-medium text-[#85858b] transition-colors group-hover:text-[#F24E1E] dark:text-[#8f8e8b]">
        <svg
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 fill-none stroke-current"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <rect x="2.5" y="3.5" width="10" height="4" rx="1" />
          <rect x="2.5" y="9.5" width="6" height="4" rx="1" />
        </svg>
        Design System · Palette &amp; Type
      </span>

      {/* Figma corner handles */}
      <span className={`${handle} -left-[3.5px] -top-[3.5px]`} />
      <span className={`${handle} -right-[3.5px] -top-[3.5px]`} />
      <span className={`${handle} -bottom-[3.5px] -left-[3.5px]`} />
      <span className={`${handle} -bottom-[3.5px] -right-[3.5px]`} />

      <ScrollReveal direction="up">
        {/* Header */}
        <header className="max-w-xl">
          <h2 className="text-2xl font-bold tracking-tight text-[#121214] sm:text-3xl dark:text-[#f5f4f2]">
            {title}
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-[#4b4b50] dark:text-[#c9c8c5]">
            {note}
          </p>
        </header>

        {/* Colors: big paint-chip style swatches */}
        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {colors.map((color) => {
            const active = feedback?.hex === color.hex;
            const ink = readableOn(color.hex);
            return (
              <li key={color.name}>
                <button
                  type="button"
                  onClick={() => copyColor(color.hex)}
                  aria-label={`Copy ${color.name} ${color.hex}`}
                  style={{ backgroundColor: color.hex, color: ink }}
                  className="group/swatch relative flex h-36 w-full flex-col justify-end overflow-hidden rounded-xl p-4 text-left shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF] sm:h-44"
                >
                  {/* Copy chip */}
                  <span
                    className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium opacity-100 transition-opacity sm:opacity-0 sm:group-hover/swatch:opacity-100 sm:group-focus-visible/swatch:opacity-100"
                    style={{
                      backgroundColor:
                        ink === "#ffffff"
                          ? "rgba(255,255,255,0.18)"
                          : "rgba(0,0,0,0.08)",
                    }}
                  >
                    {active && feedback?.status === "copied" ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : active && feedback?.status === "failed" ? (
                      "Copy failed"
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </span>

                  <span className="text-base font-semibold leading-tight">
                    {color.name}
                  </span>
                  <span className="mt-0.5 font-mono text-xs opacity-75">
                    {color.hex}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Screen reader announcement */}
        <p role="status" className="sr-only">
          {feedback
            ? feedback.status === "copied"
              ? `${feedback.hex} copied to clipboard`
              : `Could not copy ${feedback.hex}`
            : ""}
        </p>

        {/* Type + Rhythm */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-black/10 pt-8 md:grid-cols-2 dark:border-white/10">
          <div>
            <p className="text-sm font-medium text-[#6b6b72] dark:text-[#a1a1aa]">
              Typeface
            </p>
            <p
              data-font-family={font.name}
              className="design-system-typeface-sample mt-2 text-4xl font-extrabold tracking-tight text-[#121214] dark:text-[#f5f4f2]"
            >
              Aa
            </p>
            <p className="mt-1 text-base font-semibold text-[#121214] dark:text-[#f5f4f2]">
              {font.name}
            </p>
            <p className="text-sm text-[#4b4b50] dark:text-[#c9c8c5]">
              {font.weights}
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-[#6b6b72] dark:text-[#a1a1aa]">
              Layout rhythm
            </p>
            <p className="mt-2 text-lg font-semibold text-[#121214] dark:text-[#f5f4f2]">
              {rhythm.title}
            </p>
            <p className="mt-1 max-w-md whitespace-pre-line text-sm leading-relaxed text-[#4b4b50] dark:text-[#c9c8c5]">
              {rhythm.description}
            </p>
          </div>
        </div>

        {tokensNote && (
          <p className="mt-8 text-xs leading-relaxed text-[#6b6b72] dark:text-[#a1a1aa]">
            {tokensNote}
          </p>
        )}
      </ScrollReveal>
    </section>
  );
}