"use client";

import { useEffect, useState } from "react";

const INTRO_DURATION_MS = 15_000;
const EXIT_DURATION_MS = 350;

export default function PortfolioLoader() {
  const [isLoading, setIsLoading] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let exitTimer: ReturnType<typeof setTimeout>;
    const loadingTimer = setTimeout(
      () => dismiss(),
      INTRO_DURATION_MS - EXIT_DURATION_MS
    );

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
        <span className="portfolio-loader__monogram" aria-hidden="true">
          S<span>K</span>
        </span>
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
