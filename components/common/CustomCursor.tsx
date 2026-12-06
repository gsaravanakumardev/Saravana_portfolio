"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Only run in browser
    if (typeof window === "undefined") return;

    const cursor = cursorRef.current;
    const badge = badgeRef.current;
    if (!cursor) return;

    let tx = -999;
    let ty = -999;
    let x = -999;
    let y = -999;
    let rafId: number;
    let hasMoved = false;

    const updateLabel = (target: Element | null) => {
      const currentTool = document.body.dataset.tool || "move";
      if (currentTool !== "move") {
        cursor.style.display = "none";
        document.body.classList.remove("has-custom-cursor");
        return;
      }

      cursor.style.display = "block";

      if (!target) {
        cursor.classList.remove("has-label");
        if (badge) badge.textContent = "";
        return;
      }

      // Check explicit data-cur
      const curEl = target.closest("[data-cur]") as HTMLElement | null;
      if (curEl && curEl.dataset.cur) {
        cursor.classList.add("has-label");
        if (badge) badge.textContent = curEl.dataset.cur;
        return;
      }

      // Check interactive links, buttons, or project cards
      const interactiveEl = target.closest("a, button, [role='button']");
      if (interactiveEl) {
        const text = interactiveEl.textContent?.trim().toLowerCase() || "";
        const href = (interactiveEl as HTMLAnchorElement).href || "";

        let label = "Select";
        if (interactiveEl.closest("[data-project-card]") || text.includes("case study") || text.includes("work")) {
          label = "Open case";
        } else if (text.includes("resume") || href.includes("resume") || href.includes(".pdf")) {
          label = "Resume";
        } else if (text.includes("contact") || text.includes("email") || href.includes("mailto:") || href.includes("linkedin")) {
          label = "Connect";
        } else if (text.includes("copy")) {
          label = "Copy";
        } else if (text.includes("send")) {
          label = "Send";
        }

        cursor.classList.add("has-label");
        if (badge) badge.textContent = label;
      } else {
        cursor.classList.remove("has-label");
        if (badge) badge.textContent = "";
      }
    };

    const onMove = (clientX: number, clientY: number, target: Element | null) => {
      tx = clientX;
      ty = clientY;

      const currentTool = document.body.dataset.tool || "move";
      if (currentTool === "move") {
        if (!hasMoved) {
          hasMoved = true;
          cursor.style.opacity = "1";
          document.body.classList.add("has-custom-cursor");
        }
        updateLabel(target);
      } else {
        cursor.style.opacity = "0";
        document.body.classList.remove("has-custom-cursor");
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      onMove(e.clientX, e.clientY, e.target as Element);
    };

    const handleMouseMove = (e: MouseEvent) => {
      onMove(e.clientX, e.clientY, e.target as Element);
    };

    const handleScroll = () => {
      if (tx > 0 && ty > 0) {
        const el = document.elementFromPoint(tx, ty);
        updateLabel(el);
      }
    };

    const handleLeave = () => {
      hasMoved = false;
      cursor.style.opacity = "0";
      document.body.classList.remove("has-custom-cursor");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("pointerleave", handleLeave);
    document.addEventListener("mouseleave", handleLeave);
    window.addEventListener("blur", handleLeave);

    const renderLoop = () => {
      if (hasMoved) {
        x = tx;
        y = ty;
        cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      rafId = requestAnimationFrame(renderLoop);
    };

    rafId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("pointerleave", handleLeave);
      document.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("blur", handleLeave);
      document.body.classList.remove("has-custom-cursor");
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      id="cur"
      className="custom-cursor"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 999999,
        opacity: 0,
        willChange: "transform",
        transition: "opacity 0.15s ease",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        style={{
          display: "block",
          width: "22px",
          height: "22px",
          marginTop: "-2px",
          marginLeft: "-2px",
          filter: "drop-shadow(0 1px 2.5px rgba(0, 0, 0, 0.4))",
        }}
        aria-hidden="true"
      >
        <path
          d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"
          fill="#F24E1E"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <span
        ref={badgeRef}
        className="custom-cursor-badge"
        style={{
          position: "absolute",
          left: "16px",
          top: "18px",
          padding: "0.26rem 0.55rem",
          borderRadius: "8px 8px 8px 2px",
          backgroundColor: "#F24E1E",
          color: "#ffffff",
          fontFamily: "var(--font-k2d-family), sans-serif",
          fontWeight: 600,
          fontSize: "11px",
          lineHeight: 1.2,
          whiteSpace: "nowrap",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.25)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
