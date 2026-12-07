"use client";

import { useEffect, useState } from "react";

const INTRO_DURATION_MS = 5_000;
const EXIT_DURATION_MS = 350;

export default function PortfolioLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let exitTimer: ReturnType<typeof setTimeout>;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const loadingTimer = setTimeout(() => {
      if (prefersReducedMotion) {
        setIsLoading(false);
      } else {
        dismiss();
      }
    }, prefersReducedMotion ? 0 : INTRO_DURATION_MS - EXIT_DURATION_MS);

    function dismiss() {
      setIsExiting(true);
      exitTimer = setTimeout(() => setIsLoading(false), EXIT_DURATION_MS);
    }

    return () => {
      clearTimeout(loadingTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      className={`portfolio-loader${isExiting ? " is-exiting" : ""}`}
      role="status"
      aria-label="Loading Saravanan Kumar's portfolio"
    >
      <div className="portfolio-loader__center">
        <svg
          className="portfolio-loader__figma"
          viewBox="0 0 38 57"
          aria-hidden="true"
        >
          <path fill="#F24E1E" d="M19 0v19h9.5C33.746 19 38 14.746 38 9.5S33.746 0 28.5 0H19Z" />
          <path fill="#FF7262" d="M0 9.5C0 14.746 4.254 19 9.5 19H19V0H9.5C4.254 0 0 4.254 0 9.5Z" />
          <path fill="#A259FF" d="M0 28.5c0 5.246 4.254 9.5 9.5 9.5H19V19h-9.5C4.254 19 0 23.254 0 28.5Z" />
          <path fill="#1ABCFE" d="M19 19h9.5a9.5 9.5 0 0 1 0 19H19V19Z" />
          <path fill="#0ACF83" d="M0 47.5C0 42.254 4.254 38 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0Z" />
        </svg>
        <span className="portfolio-loader__name">SARAVANAN KUMAR</span>
        <span className="portfolio-loader__role">UI/UX DESIGNER</span>
        <span className="portfolio-loader__track" aria-hidden="true">
          <span className="portfolio-loader__progress" />
        </span>
      </div>
      <button
        className="portfolio-loader__skip"
        type="button"
        disabled={isExiting}
        onClick={() => {
          setIsExiting(true);
          setTimeout(() => setIsLoading(false), EXIT_DURATION_MS);
        }}
      >
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
