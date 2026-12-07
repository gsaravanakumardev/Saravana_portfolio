"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { pages, workItems, topLinks } from "@/data/navigation";
import { getProjectHref, getProjectUrlSlug } from "@/data/case-studies";
import { projects } from "@/data/projects";

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
  activePage: string;
  onActivePageChange: (page: string) => void;
  activeLayer: string;
  onActiveLayerChange: (layer: string) => void;
};

/* ---------- Icons ---------- */

const iconSvg =
  "[&>svg]:fill-none [&>svg]:stroke-current [&>svg]:stroke-[1.7] [&>svg]:[stroke-linecap:round] [&>svg]:[stroke-linejoin:round]";

function PanelIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="4" width="17" height="16" rx="1.5" />
      <path d="M9 4v16" />
    </svg>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {open ? <path d="m8 10 4 4 4-4" /> : <path d="m10 16 4-4-4-4" />}
    </svg>
  );
}

/* ---------- Shared styles (one font size for every item: text-[13px]) ---------- */

const font = "text-[13px] leading-5";
const row =
  "relative flex h-8 w-full items-center  text-left no-underline transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF]/60";
const rowIdle = "text-[var(--soft)] hover:bg-[var(--bg3)] hover:text-[var(--ink)]";
const rowActive = "bg-[#0D99FF]/15 text-[var(--ink)] font-medium";
const sectionTitle = `${font} px-3 pb-2 pt-2 font-semibold text-[var(--ink)]`;

const colorAssets = [
  { name: "Brand", value: "#F24E1E" },
  { name: "Selection", value: "#0D99FF" },
  { name: "Canvas", value: "#FAF9F6" },
  { name: "Surface", value: "#FFFFFF" },
  { name: "Ink", value: "#121214" },
  { name: "Muted", value: "#85858B" },
];

const imageAssets = [
  {
    name: "Saravana Kumar",
    image: "/images/profile/Saravana Kumar.jpg",
    href: "/about",
    background: "#f3f3f5",
    fit: "cover",
  },
  ...projects.map((project) => ({
    name: project.name,
    image: project.image,
    href: getProjectHref(project.slug),
    background: project.bg,
    fit: "contain",
  })),
];

export default function Sidebar({
  collapsed,
  onToggle,
  activePage,
  onActivePageChange,
  activeLayer,
  onActiveLayerChange,
}: SidebarProps) {
  const [activeTab, setActiveTab] = useState<"Layers" | "Assets">("Layers");
  const [workOpen, setWorkOpen] = useState(true);
  const [scrollPercent, setScrollPercent] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        const p = Math.round((window.scrollY / total) * 100);
        setScrollPercent(Math.min(100, Math.max(0, p)));
      } else {
        setScrollPercent(0);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activePage]);

  return (
    <aside
      className={`sidebar-scrollable fixed bottom-0 left-0 top-12 z-40 hidden transition-[width] duration-200 md:block ${
        collapsed
          ? "w-0 overflow-visible border-0 bg-transparent"
          : "w-[240px] overflow-y-auto border-r border-[var(--line)] bg-[var(--bg2)] text-[var(--ink)]"
      }`}
      aria-label="Portfolio sidebar"
    >
      {!collapsed ? (
        <>
          {/* Header: tabs + collapse */}
          <div className="sticky top-0 z-10 flex h-12 items-center justify-between border-b border-[var(--line)] bg-[var(--bg2)] px-3">
            <div className="flex items-center gap-1">
              {(["Layers", "Assets"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  aria-pressed={activeTab === tab}
                  className={`${font} h-8  px-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF]/60 ${
                    activeTab === tab
                      ? "bg-[var(--bg3)] font-semibold text-[var(--ink)]"
                      : "font-medium text-[var(--mute)]"
                  } ${
                    tab === "Assets"
                      ? "hover:bg-[#9747FF]/10 hover:text-[#9747FF]"
                      : "hover:text-[var(--ink)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onToggle}
              aria-label="Collapse sidebar"
              className="grid h-8 w-8 place-items-center  text-[var(--soft)] transition-colors hover:bg-[var(--bg3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF]/60"
            >
              <span className={`${iconSvg} [&>svg]:h-4 [&>svg]:w-4`}>
                <PanelIcon />
              </span>
            </button>
          </div>

          {activeTab === "Layers" ? (
            <div className="flex flex-col gap-2">
              {/* Pages */}
              <section>
                <h2 className={sectionTitle}>Pages</h2>
                <div className="flex flex-col gap-0.5">
                  {pages.map((page) => {
                    const isHome = page === "Home";
                    const isWorks = page === "Works";
                    const href = isHome ? "/" : isWorks ? "/work" : getProjectHref(page);
                    const active =
                      activePage === page ||
                      (isHome && activePage === "Home") ||
                      (isWorks && (activePage === "Portfolio" || activePage === "Works")) ||
                      (!isHome && !isWorks && getProjectUrlSlug(activePage) === getProjectUrlSlug(page));
                    return (
                      <Link
                        key={page}
                        href={href}
                        aria-current={active ? "page" : undefined}
                        className={`${row} ${font} gap-2 px-3 ${active ? rowActive : rowIdle}`}
                      >
                        <span className="grid w-4 place-items-center text-[#0D99FF]">
                          {active ? "✓" : ""}
                        </span>
                        <span className="truncate">{page}</span>
                      </Link>
                    );
                  })}
                </div>
              </section>


              {/* Layers */}
              <section>
                <h2 className={sectionTitle}>Layers</h2>
                <div className="flex flex-col gap-0.5">
                  {/* Home */}
                  <Link
                    href="/"
                    className={`${row} ${font} gap-2 px-3 ${
                      activeLayer === "Home" && activePage === "Home"
                        ? rowActive
                        : rowIdle
                    }`}
                  >
                    <Image src="/icons/Home.svg" alt="" width={16} height={16} className="shrink-0" />
                    <span className="flex-1 truncate">Home</span>
                    {activeLayer === "Home" && activePage === "Home" && (
                      <span className="font-mono text-[11px] font-semibold text-[#0D99FF]">{scrollPercent}%</span>
                    )}
                  </Link>

                  {/* Work (collapsible) */}
                  <button
                    type="button"
                    onClick={() => setWorkOpen((open) => !open)}
                    aria-expanded={workOpen}
                    className={`${row} ${font} gap-2 px-3 ${
                      workOpen ? "text-[var(--ink)]" : "text-[var(--soft)]"
                    } hover:bg-[var(--bg3)] hover:text-[var(--ink)]`}
                  >
                    <span className={`${iconSvg} shrink-0 text-[var(--mute)] [&>svg]:h-4 [&>svg]:w-4 [&>svg]:stroke-[1.25]`}>
                      <ChevronIcon open={workOpen} />
                    </span>
                    <Image src="/icons/Works.svg" alt="" width={16} height={16} className="shrink-0 dark:brightness-200 dark:contrast-200" />
                    <span className="truncate">Work</span>
                  </button>

                  {/* Work children with a guide line */}
                  {workOpen && (
                    <div className="relative ml-[19px] flex flex-col gap-0.5 border-l border-[var(--line)] pl-2">
                      {workItems.map((item) => {
                        const isItemActive =
                          activeLayer === item ||
                          activePage === item ||
                          getProjectUrlSlug(activePage) === getProjectUrlSlug(item);
                        return (
                          <Link
                            key={item}
                            href={getProjectHref(item)}
                            className={`${row} ${font} gap-2 px-3 ${
                              isItemActive ? rowActive : rowIdle
                            }`}
                          >
                            <Image
                              src="/icons/works-sub.svg"
                              alt=""
                              width={16}
                              height={16}
                              className="shrink-0"
                            />
                            <span className="flex-1 truncate">{item}</span>
                            {isItemActive && (
                              <span className="font-mono text-[11px] font-semibold text-[#0D99FF]">{scrollPercent}%</span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}

                  {/* Other links */}
                  {topLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`${row} ${font} gap-2 px-3 ${
                        activeLayer === link.label ? rowActive : rowIdle
                      }`}
                    >
                      <Image src={link.icon} alt="" width={16} height={16} className="shrink-0" />
                      <span className="flex-1 truncate">{link.label}</span>
                      {activeLayer === link.label && (
                        <span className="font-mono text-[11px] font-semibold text-[#0D99FF]">{scrollPercent}%</span>
                      )}
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="flex flex-col gap-5 px-2 pb-5">
              <div>
                <h2 className={sectionTitle}>Assets</h2>
                <p className="px-3 text-[11px] text-[var(--mute)]">
                  Portfolio library
                </p>
              </div>

              <section aria-labelledby="sidebar-image-assets">
                <div className="mb-2 flex items-center justify-between px-3">
                  <h3
                    id="sidebar-image-assets"
                    className="text-[12px] font-semibold text-[var(--ink)]"
                  >
                    Images
                  </h3>
                  <span className="text-[10px] text-[var(--mute)]">
                    {imageAssets.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 px-3">
                  {imageAssets.map((asset) => {
                    const isActive =
                      asset.href === "/about"
                        ? activePage === "About"
                        : getProjectUrlSlug(activePage) ===
                          getProjectUrlSlug(asset.name);

                    return (
                      <Link
                        key={asset.href}
                        href={asset.href}
                        aria-label={`Open ${asset.name} asset`}
                        aria-current={isActive ? "page" : undefined}
                        className={`group min-w-0 rounded-[6px] p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF]/60 ${
                          isActive ? "bg-[#0D99FF]/15" : ""
                        } hover:bg-[#9747FF]/10 hover:ring-1 hover:ring-inset hover:ring-[#9747FF]/50`}
                      >
                        <span
                          className="relative block aspect-[4/3] overflow-hidden rounded-[4px] border border-[var(--line)]"
                          style={{ backgroundColor: asset.background }}
                        >
                          <Image
                            src={asset.image}
                            alt=""
                            fill
                            sizes="100px"
                            className={`transition-transform duration-200 group-hover:scale-105 ${
                              asset.fit === "cover"
                                ? "object-cover"
                                : "object-contain p-1.5"
                            }`}
                          />
                        </span>
                        <span className="mt-1 block truncate px-0.5 text-[10px] leading-4 text-[var(--soft)]">
                          {asset.name}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>

              <section aria-labelledby="sidebar-color-assets">
                <div className="mb-2 flex items-center justify-between px-3">
                  <h3
                    id="sidebar-color-assets"
                    className="text-[12px] font-semibold text-[var(--ink)]"
                  >
                    Color styles
                  </h3>
                  <span className="text-[10px] text-[var(--mute)]">
                    {colorAssets.length}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 px-3">
                  {colorAssets.map((color) => (
                    <div
                      key={color.name}
                      className="flex min-w-0 items-center gap-2 rounded-[5px] border border-[var(--line)] bg-[var(--bg2)] p-1.5 transition-colors hover:border-[#9747FF]/60 hover:bg-[#9747FF]/10"
                    >
                      <span
                        aria-hidden="true"
                        className="h-6 w-6 shrink-0 rounded-[4px] border border-black/10"
                        style={{ backgroundColor: color.value }}
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-[10px] font-medium text-[var(--ink)]">
                          {color.name}
                        </span>
                        <span className="block text-[9px] text-[var(--mute)]">
                          {color.value}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section aria-labelledby="sidebar-type-assets">
                <h3
                  id="sidebar-type-assets"
                  className="mb-2 px-3 text-[12px] font-semibold text-[var(--ink)]"
                >
                  Typography
                </h3>
                <div className="mx-3 rounded-[6px] border border-[var(--line)] bg-[var(--bg2)] p-3 transition-colors hover:border-[#9747FF]/60 hover:bg-[#9747FF]/10">
                  <p className="text-[22px] font-bold leading-none text-[var(--ink)]">
                    Aa
                  </p>
                  <p className="mt-2 text-[11px] font-semibold text-[var(--ink)]">
                    K2D
                  </p>
                  <p className="text-[10px] text-[var(--mute)]">
                    Interface · 400–800
                  </p>
                </div>
              </section>
            </div>
          )}
        </>
      ) : (
        <div className="fixed left-4 top-16 z-[60] h-10 w-28 rounded-lg border border-[var(--line)] bg-[var(--bg2)] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
          <button
            type="button"
            onClick={onToggle}
            aria-label="Expand sidebar"
            className={`${font} flex h-full w-full items-center gap-2 rounded-lg px-3 font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--bg3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D99FF]/60`}
          >
            <span className={`${iconSvg} [&>svg]:h-[18px] [&>svg]:w-[18px]`}>
              <PanelIcon />
            </span>
            <span>Layers</span>
          </button>
        </div>
      )}
    </aside>
  );
}