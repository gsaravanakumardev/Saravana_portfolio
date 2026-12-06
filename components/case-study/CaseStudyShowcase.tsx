"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";

type CaseStudyShowcaseProps = {
  heroImage: string;
  heroImageAlt?: string;
  cardBg: string;
};

export default function CaseStudyShowcase({
  heroImage,
  heroImageAlt = "Project Showcase Artwork",
  cardBg,
}: CaseStudyShowcaseProps) {
  const [zoomed, setZoomed] = useState(false);
  const previewButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!zoomed) return;

    const previousOverflow = document.body.style.overflow;
    const previewButton = previewButtonRef.current;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previewButton?.focus();
    };
  }, [zoomed]);

  return (
    <>
      <div className="relative overflow-hidden rounded-[6px] border border-black/5 dark:border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
        <button
          ref={previewButtonRef}
          type="button"
          onClick={() => setZoomed(true)}
          aria-label={`Zoom in on ${heroImageAlt}`}
          className="group relative flex h-[260px] w-full cursor-zoom-in items-center justify-center p-4 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0D99FF] sm:h-[340px] sm:p-6 lg:h-[400px] lg:p-8"
          style={{ backgroundColor: cardBg }}
        >
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            preload
            className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02] sm:p-5"
            sizes="(min-width: 1024px) 58vw, 94vw"
          />

          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-[5px] bg-black/70 px-2.5 py-1 text-[11px] font-semibold text-white opacity-100 backdrop-blur-sm transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
            <Maximize2 className="w-3 h-3" /> Zoom
          </span>
        </button>
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen inspection"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md p-4 sm:p-8 flex flex-col items-center justify-center gap-4"
        >
          <div className="w-full max-w-6xl flex items-center justify-between text-white">
            <p className="text-[14px] font-semibold">{heroImageAlt}</p>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setZoomed(false)}
              className="inline-flex items-center gap-1.5 rounded-[7px] bg-white/10 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="w-4 h-4" /> Close
            </button>
          </div>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-6xl h-[80vh] rounded-[8px] overflow-hidden p-4 sm:p-6 flex items-center justify-center"
            style={{ backgroundColor: cardBg }}
          >
            <Image
              src={heroImage}
              alt={heroImageAlt}
              fill
              className="object-contain p-4"
              sizes="95vw"
            />
          </div>
        </div>
      )}
    </>
  );
}
