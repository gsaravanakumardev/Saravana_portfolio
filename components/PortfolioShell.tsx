"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import FigmaDock from "@/components/common/FigmaDock";
import CustomCursor from "@/components/common/CustomCursor";
import PortfolioLoader from "@/components/common/PortfolioLoader";
import { getCaseStudyBySlug, getProjectHref } from "@/data/case-studies";

function resolvePageFromPathname(pathname: string): string {
  if (!pathname || pathname === "/") return "Home";
  if (pathname === "/work" || pathname === "/works") return "Works";
  if (pathname === "/about") return "About";
  if (pathname === "/contact") return "Contact";
  if (pathname.startsWith("/work/")) {
    const slug = pathname.replace("/work/", "").split("/")[0];
    const study = getCaseStudyBySlug(slug);
    return study ? study.meta.title : slug;
  }
  return "Home";
}

function resolveHrefForPage(page: string): string {
  if (page === "Home" || page === "Portfolio") return "/";
  if (page === "Work" || page === "Works") return "/work";
  if (page === "About") return "/about";
  if (page === "Contact") return "/contact";
  return getProjectHref(page);
}

export default function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const pathname = usePathname() || "/";
  const router = useRouter();

  const activePage = resolvePageFromPathname(pathname);
  const activeLayer = activePage;

  const handleHeaderNavigate = (label: "Home" | "Work" | "About" | "Contact") => {
    router.push(resolveHrefForPage(label));
  };

  const handlePageChange = (page: string) => {
    router.push(resolveHrefForPage(page));
  };

  return (
    <div id="home" className="min-h-screen bg-[var(--bg)]">
      <PortfolioLoader />
      <Header activePage={activePage} onNavigate={handleHeaderNavigate} />
      <div className="relative flex min-h-[calc(100vh-48px)]">
        <Sidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed((collapsed) => !collapsed)}
          activePage={activePage}
          onActivePageChange={handlePageChange}
          activeLayer={activeLayer}
          onActiveLayerChange={() => {}}
        />
        <main
          className={`relative min-h-[calc(100vh-48px)] flex-1 overflow-x-hidden bg-[var(--bg)] pb-8 transition-[margin] duration-200 ${
            sidebarCollapsed ? "ml-0 md:ml-0" : "ml-0 md:ml-[240px]"
          }`}
          aria-label="Portfolio content"
        >
          {children}
        </main>
      </div>
      <FigmaDock />
      <CustomCursor />
    </div>
  );
}
