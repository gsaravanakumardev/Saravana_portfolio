"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronRight } from "lucide-react";
import { navItems } from "@/data/navigation";
import { getCaseStudyBySlug } from "@/data/case-studies";

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20.2 15.2A8.7 8.7 0 0 1 8.8 3.8a8.7 8.7 0 1 0 11.4 11.4Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {open ? (
        <path d="M6 6l12 12M18 6L6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

type HeaderProps = {
  activePage: string;
  onNavigate: (label: "Home" | "Work" | "About" | "Contact") => void;
};

export default function Header({ activePage, onNavigate }: HeaderProps) {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("portfolio-theme");
    const shouldUseDark =
      savedTheme === "dark" ||
      (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);

    if (shouldUseDark) {
      setTimeout(() => setDarkMode(true), 0);
    }
    document.documentElement.classList.toggle("dark", shouldUseDark);
    document.documentElement.setAttribute("data-theme", shouldUseDark ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme ? "dark" : "light");
    localStorage.setItem("portfolio-theme", nextTheme ? "dark" : "light");
  };

  const currentProject = getCaseStudyBySlug(activePage);
  const isProjectPage = Boolean(currentProject);

  const activeNavLabel =
    activePage === "Portfolio" || activePage === "Home"
      ? "Home"
      : activePage === "About"
        ? "About"
        : activePage === "Contact"
          ? "Contact"
          : isProjectPage || activePage === "Work" || activePage === "Works"
            ? "Work"
            : "";

  const breadcrumb =
    activePage === "Portfolio" || activePage === "Home"
      ? ["Home"]
      : activePage === "Works"
        ? ["Work"]
        : isProjectPage
          ? ["Work", currentProject!.meta.title]
          : [activePage];

  return (
    <header className={`sticky top-0 z-50 h-12 w-full border-b backdrop-blur-md ${darkMode ? "border-[var(--line)] bg-[var(--bg2)]/95 text-[var(--ink)]" : "border-[#ECECEC] bg-white/95 text-[#171717]"}`}>
      <div className="grid h-full grid-cols-[1fr_auto] items-center px-4 md:grid-cols-[minmax(208px,1fr)_auto_minmax(296px,1fr)]">
        <Link className="flex min-w-0 items-center gap-2 whitespace-nowrap text-[16px] no-underline" href="/" aria-label="Go to home">
          <span className="inline-flex h-10 w-10 shrink-0 overflow-hidden rounded-full">
            <Image
              src="/images/profile/Saravana Kumar.jpg"
              alt="Saravana Kumar"
              width={40}
              height={40}
              className="h-full w-full object-cover object-center"
              priority
            />
          </span>
          <span className="font-bold tracking-[-0.02em]">Saravana Kumar</span>
          <span className="hidden items-center gap-2 text-[var(--mute)] md:flex" aria-label="Breadcrumb">
            <ChevronRight className="h-4 w-4 shrink-0 text-[#A1A1AA]" strokeWidth={1.8} aria-hidden="true" />
            {breadcrumb.map((segment, index) => (
              <span key={segment} className="flex items-center gap-2">
                {index > 0 && (
                  <ChevronRight
                    className="h-4 w-4 shrink-0 text-[#A1A1AA]"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`max-w-32 truncate font-medium ${index === breadcrumb.length - 1 ? "text-[var(--ink)]" : "text-[var(--mute)]"
                    }`}
                  title={segment}
                >
                  {segment}
                </span>
              </span>
            ))}
          </span>
        </Link>

        <nav className="hidden h-full items-center gap-6 md:flex lg:gap-8" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={activeNavLabel === item.label ? "page" : undefined}
              className={`relative flex h-10 items-center text-[16px] font-medium no-underline transition-opacity hover:opacity-60 ${activeNavLabel === item.label ? "text-[var(--ink)]" : "text-[var(--mute)]"
                }`}
            >
              {item.label}
              {activeNavLabel === item.label && (
                <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[var(--ink)]" />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <span className="relative isolate hidden h-8 w-12 shrink-0 md:flex" aria-label="You and Saravana Kumar">
            <span className="absolute left-0 z-[1] inline-flex h-8 w-8 overflow-hidden rounded-full border-2 border-[var(--bg2)] bg-[var(--bg3)]">
              <Image
                src="/images/profile/Saravana Kumar.jpg"
                alt=""
                width={32}
                height={32}
                className="h-full w-full object-cover object-center"
              />
            </span>
            <span className="absolute left-4 z-[2] inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--bg2)] bg-[#2563EB] text-xs font-bold text-white">
              You
            </span>
          </span>

          <button
            type="button"
            className={`grid h-9 w-9 place-items-center rounded-lg border-0 transition-colors ${darkMode ? "bg-[var(--bg3)] text-[var(--ink)] hover:bg-[var(--fx-ui2)]" : "bg-[#F4F4F4] text-[#171717] hover:bg-[#EDEDED]"}`}
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light theme" : "Switch to dark theme"}
          >
            <span className="[&>svg]:h-[19px] [&>svg]:w-[19px] [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.8] [&>svg]:stroke-linecap-round [&>svg]:stroke-linejoin-round">
              {darkMode ? <SunIcon /> : <MoonIcon />}
            </span>
          </button>

          <a
            className="hidden h-9 items-center justify-center rounded-lg px-4 text-sm font-semibold text-[var(--ink)] no-underline transition-colors hover:text-[var(--mute)] md:inline-flex"
            href="/docs/Saravanan Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume
          </a>

          <Link
            href="/contact"
            className="hidden h-8 px-4 items-center justify-center rounded-[7px] bg-[#F24E1E] text-xs font-semibold text-white no-underline transition-all hover:bg-[#DC414D] md:inline-flex shadow-sm hover:-translate-y-0.5"
          >
            Contact
          </Link>

          <span className="hidden text-[15px] text-[var(--mute)] lg:inline">100%</span>

          <button
            type="button"
            className={`grid h-9 w-9 place-items-center rounded-lg border-0 md:hidden ${darkMode ? "bg-[var(--bg3)] text-[var(--ink)]" : "bg-[#F4F4F4] text-[#171717]"}`}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span className="[&>svg]:h-[19px] [&>svg]:w-[19px] [&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.8] [&>svg]:stroke-linecap-round [&>svg]:stroke-linejoin-round">
              <MenuIcon open={menuOpen} />
            </span>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className={`absolute left-0 top-12 flex w-full flex-col border-b px-4 py-2 md:hidden ${darkMode ? "border-[var(--line)] bg-[var(--bg2)]" : "border-[#ECECEC] bg-white"}`} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              aria-current={activeNavLabel === item.label ? "page" : undefined}
              className={`border-b px-2 py-3 text-base font-semibold no-underline last:border-b-0 transition-colors ${activeNavLabel === item.label ? "bg-[#0D99FF]/15 " : ""
                } ${darkMode ? "border-[var(--line)] text-[var(--ink)] hover:bg-[var(--bg3)]" : "border-[#ECECEC] text-[#171717] hover:bg-[#F5F5F6]"}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
