"use client";

import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Code2 } from "lucide-react";

type ToolType = "move" | "frame" | "rect" | "pen" | "text" | "hand" | "comment";

type CommentContext = {
  pageTitle: string;
  pagePath: string;
  sectionTitle: string;
  elementTag: string;
  elementLabel: string;
  elementWidth: number;
  elementHeight: number;
  documentX: number;
  documentY: number;
};

type CommentDraft = {
  id: string;
  x: number;
  y: number;
  context: CommentContext;
};

interface DrawnShape {
  id: string;
  type: "frame" | "rect" | "pen" | "text" | "comment";
  x: number;
  y: number;
  w?: number;
  h?: number;
  d?: string;
  text?: string;
  name?: string;
  context?: CommentContext;
}

type InspectorKind = "Text" | "Box" | "Image" | "Element";

type InspectorSelection = {
  element: Element;
  kind: InspectorKind;
  tagName: string;
  pathname: string;
  left: number;
  top: number;
  width: number;
  height: number;
  tooltipLeft: number;
  tooltipTop: number;
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
  color: string;
  padding: string;
  backgroundColor: string;
  imageAlt: string;
  imageSize: string;
};

function colorToHex(color: string) {
  const channels = color.match(/\d+(?:\.\d+)?/g);
  if (!channels || channels.length < 3) return color;

  return `#${channels
    .slice(0, 3)
    .map((channel) => Math.round(Number(channel)).toString(16).padStart(2, "0"))
    .join("")}`;
}

function getInspectorSelection(
  element: Element,
  kind: InspectorKind,
  pathname: string
): InspectorSelection {
  const bounds = element.getBoundingClientRect();
  const styles = window.getComputedStyle(element);
  const tooltipWidth = Math.min(280, window.innerWidth - 16);
  const tooltipHeight = kind === "Box" ? 78 : 62;
  const left = Math.max(8, Math.min(bounds.left, window.innerWidth - tooltipWidth - 8));
  const belowTop = bounds.bottom + 8;
  const top =
    belowTop + tooltipHeight <= window.innerHeight - 8
      ? belowTop
      : Math.max(8, bounds.top - tooltipHeight - 8);
  const image = element instanceof HTMLImageElement ? element : null;

  return {
    element,
    kind,
    tagName: element.tagName.toLowerCase(),
    pathname,
    left: bounds.left,
    top: bounds.top,
    width: bounds.width,
    height: bounds.height,
    tooltipLeft: left,
    tooltipTop: top,
    fontFamily: styles.fontFamily.split(",")[0].replace(/^['"]|['"]$/g, ""),
    fontSize: styles.fontSize,
    fontWeight: styles.fontWeight,
    color: colorToHex(styles.color),
    padding: styles.padding,
    backgroundColor:
      styles.backgroundColor === "rgba(0, 0, 0, 0)"
        ? "transparent"
        : colorToHex(styles.backgroundColor),
    imageAlt: image?.alt.trim() || "Alt text not set",
    imageSize:
      image && image.naturalWidth > 0
        ? `${image.naturalWidth} × ${image.naturalHeight}`
        : "Image dimensions unavailable",
  };
}

function getInspectorTarget(target: Element) {
  const element = target.closest("svg") ?? target;
  const tagName = element.tagName.toLowerCase();
  const kind: InspectorKind =
    tagName === "img"
      ? "Image"
      : /^(h[1-6]|p|a|span|li|button|label|small|strong|em|code)$/.test(tagName)
        ? "Text"
        : /^(div|section|article|main|aside|nav|header|footer|figure|form|ul|ol)$/.test(tagName)
          ? "Box"
          : "Element";

  return { element, kind };
}

function getCommentTargetLabel(element: Element) {
  const directLabel =
    element.getAttribute("aria-label") ||
    element.getAttribute("alt") ||
    element.getAttribute("title");
  if (directLabel) return directLabel;

  if (
    element instanceof HTMLInputElement ||
    element instanceof HTMLTextAreaElement ||
    element instanceof HTMLSelectElement
  ) {
    const label = element.labels?.[0]?.innerText || element.getAttribute("placeholder");
    return label?.trim() || `${element.tagName.toLowerCase()} form field`;
  }

  const visibleText = element instanceof HTMLElement ? element.innerText : element.textContent;
  return visibleText?.replace(/\s+/g, " ").trim() || `${element.tagName.toLowerCase()} element`;
}

function getCommentContext(
  element: Element,
  x: number,
  y: number,
  pathname: string
): CommentContext {
  const section = element.closest<HTMLElement>(
    "section, article, main, aside, nav, header, footer"
  );
  const sectionHeading = section?.querySelector<HTMLElement>("h1, h2, h3, h4, h5, h6");
  const sectionTitle =
    section?.getAttribute("aria-label") ||
    sectionHeading?.innerText ||
    section?.tagName.toLowerCase() ||
    "Page content";
  const bounds = element.getBoundingClientRect();

  return {
    pageTitle: document.title.trim().slice(0, 180) || "Portfolio page",
    pagePath: pathname,
    sectionTitle: sectionTitle.replace(/\s+/g, " ").trim().slice(0, 180),
    elementTag: element.tagName.toLowerCase(),
    elementLabel: getCommentTargetLabel(element).replace(/\s+/g, " ").trim().slice(0, 240),
    elementWidth: Math.round(bounds.width),
    elementHeight: Math.round(bounds.height),
    documentX: Math.round(x + window.scrollX),
    documentY: Math.round(y + window.scrollY),
  };
}

export default function FigmaDock() {
  const [activeTool, setActiveTool] = useState<ToolType>("move");
  const [devModeOpen, setDevModeOpen] = useState(false);
  const [inspection, setInspection] = useState<InspectorSelection | null>(null);
  const [shapes, setShapes] = useState<DrawnShape[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentDraw, setCurrentDraw] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [penPoints, setPenPoints] = useState<string>("");
  const [commentOpen, setCommentOpen] = useState<CommentDraft | null>(null);
  const [commentText, setCommentText] = useState("");
  const [commentStatus, setCommentStatus] = useState<"idle" | "sending">("idle");
  const [commentError, setCommentError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || "/";
  const currentInspection =
    inspection?.pathname === pathname ? inspection : null;
  const inspectedElement = currentInspection?.element ?? null;
  const inspectedKind = currentInspection?.kind ?? null;

  useEffect(() => {
    document.body.dataset.tool = activeTool;
  }, [activeTool]);

  useEffect(() => {
    if (!devModeOpen) return;

    const handleInspectClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("[data-dev-mode-ui], #fx-canvas-overlay")) return;

      const target = getInspectorTarget(event.target);
      if (!target.element) return;
      setInspection(getInspectorSelection(target.element, target.kind, pathname));
      event.preventDefault();
      event.stopPropagation();
    };

    document.addEventListener("click", handleInspectClick, true);
    return () => document.removeEventListener("click", handleInspectClick, true);
  }, [devModeOpen, pathname]);

  useEffect(() => {
    if (!devModeOpen || !inspectedElement || !inspectedKind) return;

    const updateInspection = () => {
      setInspection((current) => {
        if (
          !current ||
          current.pathname !== pathname ||
          !inspectedElement.isConnected
        ) return null;
        return getInspectorSelection(inspectedElement, inspectedKind, pathname);
      });
    };

    window.addEventListener("resize", updateInspection);
    window.addEventListener("scroll", updateInspection, true);
    return () => {
      window.removeEventListener("resize", updateInspection);
      window.removeEventListener("scroll", updateInspection, true);
    };
  }, [
    devModeOpen,
    inspectedElement,
    inspectedKind,
    pathname,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable ||
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target instanceof HTMLSelectElement)
      ) return;
      if (
        e.shiftKey &&
        !e.repeat &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey &&
        e.key.toLowerCase() === "d"
      ) {
        e.preventDefault();
        setActiveTool("move");
        setInspection(null);
        setDevModeOpen((isOpen) => !isOpen);
      } else if (e.key === "v" || e.key === "V") setActiveTool("move");
      else if (e.key === "f" || e.key === "F") setActiveTool("frame");
      else if (e.key === "r" || e.key === "R") setActiveTool("rect");
      else if (e.key === "p" || e.key === "P") setActiveTool("pen");
      else if (e.key === "t" || e.key === "T") setActiveTool("text");
      else if (e.key === "h" || e.key === "H") setActiveTool("hand");
      else if (e.key === "c" || e.key === "C") setActiveTool("comment");
      else if (e.key === "Escape") {
        setDevModeOpen(false);
        setInspection(null);
        setActiveTool("move");
        setCommentOpen(null);
        setCommentError(null);
        setCommentStatus("idle");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (activeTool === "move") return;

    const startX = e.clientX;
    const startY = e.clientY;

    if (activeTool === "text") {
      const newText: DrawnShape = {
        id: "text-" + Date.now(),
        type: "text",
        x: startX,
        y: startY,
        text: "Type something here...",
      };
      setShapes((prev) => [...prev, newText]);
      setActiveTool("move");
      return;
    }

    if (activeTool === "comment") {
      const id = "cmt-" + Date.now();
      const overlay = canvasRef.current;
      const previousPointerEvents = overlay?.style.pointerEvents ?? "";
      let target: Element = document.body;
      if (overlay) {
        overlay.style.pointerEvents = "none";
        try {
          target = document.elementFromPoint(startX, startY) ?? document.body;
        } finally {
          overlay.style.pointerEvents = previousPointerEvents;
        }
      }
      const context = getCommentContext(target, startX, startY, pathname);
      const newComment: DrawnShape = {
        id,
        type: "comment",
        x: startX,
        y: startY,
        context,
      };
      setShapes((prev) => [...prev, newComment]);
      setCommentOpen({ id, x: startX, y: startY, context });
      setCommentError(null);
      setCommentStatus("idle");
      setActiveTool("move");
      return;
    }

    if (activeTool === "pen") {
      setIsDrawing(true);
      setPenPoints(`M ${startX} ${startY}`);
      return;
    }

    if (activeTool === "frame" || activeTool === "rect") {
      setIsDrawing(true);
      setCurrentDraw({ x: startX, y: startY, w: 0, h: 0 });
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDrawing) return;

    if (activeTool === "pen") {
      setPenPoints((prev) => prev + ` L ${e.clientX} ${e.clientY}`);
      return;
    }

    if (currentDraw) {
      const w = e.clientX - currentDraw.x;
      const h = e.clientY - currentDraw.y;
      setCurrentDraw((prev) => prev ? { ...prev, w, h } : null);
    }
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (activeTool === "pen" && penPoints) {
      const newShape: DrawnShape = {
        id: "pen-" + Date.now(),
        type: "pen",
        x: 0,
        y: 0,
        d: penPoints,
      };
      setShapes((prev) => [...prev, newShape]);
      setPenPoints("");
      setActiveTool("move");
      return;
    }

    if (currentDraw && (Math.abs(currentDraw.w) > 10 || Math.abs(currentDraw.h) > 10)) {
      const x = currentDraw.w < 0 ? currentDraw.x + currentDraw.w : currentDraw.x;
      const y = currentDraw.h < 0 ? currentDraw.y + currentDraw.h : currentDraw.y;
      const w = Math.abs(currentDraw.w);
      const h = Math.abs(currentDraw.h);

      const newShape: DrawnShape = {
        id: (activeTool === "frame" ? "frame-" : "rect-") + Date.now(),
        type: activeTool === "frame" ? "frame" : "rect",
        x,
        y,
        w,
        h,
        name: activeTool === "frame" ? `Frame ${shapes.filter(s => s.type === "frame").length + 1}` : undefined,
      };
      setShapes((prev) => [...prev, newShape]);
      setCurrentDraw(null);
      setActiveTool("move");
    } else {
      setCurrentDraw(null);
    }
  };

  const handleUndo = () => {
    setShapes((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    setShapes([]);
    setCommentOpen(null);
  };

  const tools: { id: ToolType; label: string; shortcut: string; icon: React.ReactNode }[] = [
    {
      id: "move",
      label: "Move",
      shortcut: "V",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-current stroke-current" strokeWidth="1">
          <path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" />
        </svg>
      ),
    },
    {
      id: "frame",
      label: "Frame",
      shortcut: "F",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" x2="2" y1="6" y2="6" />
          <line x1="22" x2="2" y1="18" y2="18" />
          <line x1="6" x2="6" y1="2" y2="22" />
          <line x1="18" x2="18" y1="2" y2="22" />
        </svg>
      ),
    },
    {
      id: "rect",
      label: "Rectangle",
      shortcut: "R",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-none stroke-current" strokeWidth="1.6">
          <rect width="18" height="18" x="3" y="3" rx="2" />
        </svg>
      ),
    },
    {
      id: "pen",
      label: "Pen",
      shortcut: "P",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />
          <path d="m15 5 4 4" />
        </svg>
      ),
    },
    {
      id: "text",
      label: "Text",
      shortcut: "T",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-none stroke-current" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="4 7 4 4 20 4 20 7" />
          <line x1="9" x2="15" y1="20" y2="20" />
          <line x1="12" x2="12" y1="4" y2="20" />
        </svg>
      ),
    },
    {
      id: "hand",
      label: "Hand",
      shortcut: "H",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0" />
          <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2" />
          <path d="M10 10.5V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v8" />
          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" />
        </svg>
      ),
    },
    {
      id: "comment",
      label: "Comment",
      shortcut: "C",
      icon: (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] fill-none stroke-current" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* ── Active Drawing / Canvas Interactive Overlay ── */}
      <div
        id="fx-canvas-overlay"
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Render persistent drawn SVG paths */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {shapes
            .filter((s) => s.type === "pen" && s.d)
            .map((s) => (
              <path key={s.id} d={s.d} fill="none" stroke="#F24E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            ))}
          {penPoints && (
            <path d={penPoints} fill="none" stroke="#F24E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>

        {/* Render drawn shapes (Frames, Rectangles, Text, Comments) */}
        {shapes.map((s) => {
          if (s.type === "frame") {
            return (
              <div
                key={s.id}
                className="ink__frame ink__shape group"
                style={{ left: s.x, top: s.y, width: s.w, height: s.h }}
              >
                <span className="ink__frame-label">{s.name}</span>
                <span className="ink__size">{Math.round(s.w || 0)} × {Math.round(s.h || 0)}</span>
              </div>
            );
          }
          if (s.type === "rect") {
            return (
              <div
                key={s.id}
                className="ink__rect ink__shape"
                style={{ left: s.x, top: s.y, width: s.w, height: s.h }}
              >
                <span className="ink__size">{Math.round(s.w || 0)} × {Math.round(s.h || 0)}</span>
              </div>
            );
          }
          if (s.type === "text") {
            return (
              <div
                key={s.id}
                contentEditable
                suppressContentEditableWarning
                className="absolute text-[16px] font-semibold text-[#121214] dark:text-white px-2 py-1 outline-none border border-dashed border-[#0D99FF] rounded-[4px] bg-white/70 dark:bg-black/70 backdrop-blur-sm pointer-events-auto shadow-sm"
                style={{ left: s.x, top: s.y }}
              >
                {s.text}
              </div>
            );
          }
          if (s.type === "comment") {
            // Don't render static pin if this comment is actively being edited in the popover
            if (commentOpen?.id === s.id) return null;
            if (!s.text) return null;

            return (
              <div
                key={s.id}
                className="absolute pointer-events-auto group -translate-y-full -translate-x-1"
                style={{ left: s.x, top: s.y }}
              >
                {/* Single Solid Teardrop Pin in Brand Red matching Ref */}
                <div
                  className="w-8 h-8 rounded-full rounded-bl-none bg-[#F24E1E] shadow-[0_3px_10px_rgba(253,80,81,0.35)] cursor-pointer hover:scale-110 transition-transform"
                  onClick={() => {
                    setCommentOpen({
                      id: s.id,
                      x: s.x,
                      y: s.y,
                      context: s.context ?? getCommentContext(document.body, s.x, s.y, pathname),
                    });
                    setCommentText(s.text || "");
                    setCommentError(null);
                    setCommentStatus("idle");
                  }}
                />

                {/* Comment preview tooltip on hover */}
                <div className="absolute left-10 top-0 z-50 hidden max-w-[320px] flex-col gap-1 rounded-[8px] border border-black/10 bg-white px-3 py-2 shadow-xl group-hover:flex dark:border-white/10 dark:bg-[#19191c]">
                  <span className="pr-5 text-[12px] font-medium text-[#121214] dark:text-[#f5f4f2]">{s.text}</span>
                  <span className="text-[11px] text-[#66666d] dark:text-[#aaa9a6]">
                    {s.context?.pageTitle || "Portfolio"} · {s.context?.sectionTitle || "Page"}
                  </span>
                  <span className="text-[10px] text-[#85858b] dark:text-[#8f8e8b]">
                    {s.context?.pagePath || pathname} · &lt;{s.context?.elementTag || "body"}&gt; · {Math.round(s.context?.elementWidth || 0)} × {Math.round(s.context?.elementHeight || 0)}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShapes((prev) => prev.filter((item) => item.id !== s.id));
                    }}
                    className="absolute right-2 top-2 text-[#85858b] text-xs font-bold hover:text-[#F24E1E] dark:text-[#8f8e8b]"
                    title="Delete note"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          }
          return null;
        })}

        {/* Live drawing preview */}
        {currentDraw && (
          <div
            className={activeTool === "frame" ? "ink__frame ink__shape" : "ink__rect ink__shape"}
            style={{
              left: currentDraw.w < 0 ? currentDraw.x + currentDraw.w : currentDraw.x,
              top: currentDraw.h < 0 ? currentDraw.y + currentDraw.h : currentDraw.y,
              width: Math.abs(currentDraw.w),
              height: Math.abs(currentDraw.h),
            }}
          >
            {activeTool === "frame" && (
              <span className="ink__frame-label">New Frame</span>
            )}
            <span className="ink__size !opacity-100">
              {Math.round(Math.abs(currentDraw.w))} × {Math.round(Math.abs(currentDraw.h))}
            </span>
          </div>
        )}

        {/* Comment Popover - Styled exactly like Figma & Reference Image */}
        {commentOpen && (
          <div
            className="absolute z-50 pointer-events-auto flex items-center gap-2.5 -translate-y-full -translate-x-1 select-none"
            style={{ left: commentOpen.x, top: commentOpen.y }}
          >
            {/* Left: Single Solid Teardrop Comment Pin in Brand Red (Matching Ref Image) */}
            <div className="w-8 h-8 rounded-full rounded-bl-none bg-[#F24E1E] shadow-[0_3px_10px_rgba(253,80,81,0.35)] shrink-0" />

            {/* Right: Pill Input Capsule */}
            <div className="flex flex-col gap-1.5">
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const comment = commentText.trim();
                if (!comment || commentStatus === "sending") return;

                setCommentStatus("sending");
                setCommentError(null);
                try {
                  const response = await fetch("/api/comment", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      comment,
                      x: commentOpen.x,
                      y: commentOpen.y,
                      context: commentOpen.context,
                    }),
                  });
                  const result: unknown = await response.json();
                  const serverMessage =
                    typeof result === "object" &&
                    result !== null &&
                    "error" in result &&
                    typeof result.error === "string"
                      ? result.error
                      : "Unable to send comment. Please try again.";
                  if (!response.ok) throw new Error(serverMessage);
                  if (
                    typeof result !== "object" ||
                    result === null ||
                    !("message" in result) ||
                    typeof result.message !== "string"
                  ) {
                    throw new Error("The server returned an invalid response. Please try again.");
                  }

                  setShapes((prev) =>
                    prev.map((shape) =>
                      shape.id === commentOpen.id
                        ? { ...shape, text: comment, context: commentOpen.context }
                        : shape
                    )
                  );
                  setCommentOpen(null);
                  setCommentText("");
                  setCommentStatus("idle");
                } catch (error) {
                  console.error("Portfolio comment submission failed:", error);
                  setCommentError(
                    error instanceof Error
                      ? error.message
                      : "Unable to send comment. Please try again."
                  );
                  setCommentStatus("idle");
                }
              }}
              className="flex items-center gap-2 bg-white dark:bg-[#19191c] border-[1.5px] border-[#F24E1E] ring-[2.5px] ring-[#F24E1E]/20 rounded-full h-10 pl-4 pr-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.15)] min-w-[280px] sm:min-w-[340px] transition-all"
            >
              <input
                type="text"
                autoFocus
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment"
                aria-invalid={Boolean(commentError)}
                className="flex-1 bg-transparent border-none outline-none text-[13px] text-[#121214] dark:text-[#f5f4f2] placeholder:text-[#85858b] dark:placeholder:text-[#8f8e8b] min-w-0"
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    // Remove if no text, otherwise close
                    setShapes((prev) => prev.filter((s) => s.id !== commentOpen.id || s.text));
                    setCommentOpen(null);
                    setCommentText("");
                    setCommentError(null);
                    setCommentStatus("idle");
                  }
                }}
              />
              <button
                type="submit"
                disabled={!commentText.trim() || commentStatus === "sending"}
                aria-label={commentStatus === "sending" ? "Sending comment" : "Send comment"}
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${commentText.trim() && commentStatus !== "sending"
                  ? "bg-[#F24E1E] text-white hover:bg-[#DC414D] hover:scale-105 shadow-sm cursor-pointer"
                  : "bg-[#e5e5e7] dark:bg-[#2e2e32] text-[#a1a1aa] cursor-not-allowed"
                  }`}
              >
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 12V4M4 8l4-4 4 4" />
                </svg>
              </button>
            </form>
            {commentError && (
              <p role="alert" className="max-w-[340px] text-[12px] leading-relaxed text-red-600 dark:text-red-400">
                {commentError}
              </p>
            )}
            </div>
          </div>
        )}
      </div>

      {/* ── Figma Floating Toolbar Dock ── */}
      <div
        role="toolbar"
        aria-label="Portfolio tools"
        data-dev-mode-ui
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 flex max-w-[calc(100vw-1rem)] -translate-x-1/2 items-center gap-[2px] overflow-x-auto rounded-[12px] border border-black/10 bg-white p-[3px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-300 [scrollbar-width:none] dark:border-white/10 dark:bg-[#1e1e1f] dark:shadow-[0_12px_32px_rgba(0,0,0,0.5)] [&::-webkit-scrollbar]:hidden"
      >
        {tools.map((t) => {
          const isActive = activeTool === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTool(t.id)}
              aria-label={`${t.label} tool (${t.shortcut})`}
              className={`group relative grid place-items-center w-[34px] h-[34px] rounded-[7px] transition-colors ${isActive
                ? "bg-[#0D99FF] text-white"
                : "text-[#4b4b50] dark:text-[#c9c8c5] hover:bg-[#f0f0f2] dark:hover:bg-[#2a2a2b] hover:text-[#121214] dark:text-[#f5f4f2] dark:hover:text-white"
                }`}
            >
              {t.icon}
              <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-150 px-2 py-1 bg-[#121214] text-white text-[11px] font-medium whitespace-nowrap rounded-[5px] shadow-sm">
                {t.label} · {t.shortcut}
              </span>
            </button>
          );
        })}

        <div aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-black/10 dark:bg-white/10" />
        <button
          type="button"
          onClick={() => {
            setActiveTool("move");
            setInspection(null);
            setDevModeOpen((isOpen) => !isOpen);
          }}
          aria-label={devModeOpen ? "Close Dev Mode (Shift+D)" : "Open Dev Mode (Shift+D)"}
          aria-pressed={devModeOpen}
          aria-controls={devModeOpen ? "dev-mode-panel" : undefined}
          className={`group relative grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[7px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF] ${
            devModeOpen
              ? "bg-[#0D99FF] text-white"
              : "text-[#4b4b50] hover:bg-[#f0f0f2] hover:text-[#121214] dark:text-[#f5f4f2] dark:hover:bg-[#2a2a2b] dark:hover:text-white"
          }`}
        >
          <Code2 aria-hidden="true" size={17} />
          <span className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[5px] bg-[#121214] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
            Dev Mode · Shift+D
          </span>
        </button>

        {/* Undo and Clear actions when elements exist */}
        {shapes.length > 0 && (
          <>
            <div className="w-px h-5 bg-black/10 dark:bg-white/10 mx-1" />
            <button
              type="button"
              onClick={handleUndo}
              aria-label="Undo last shape"
              title="Undo (Ctrl+Z)"
              className="grid place-items-center w-[30px] h-[34px] rounded-[7px] text-[#4b4b50] dark:text-[#c9c8c5] hover:bg-[#f0f0f2] dark:hover:bg-[#2a2a2b] text-xs font-bold"
            >
              ↩
            </button>
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear all annotations"
              title="Clear all"
              className="grid place-items-center w-[30px] h-[34px] rounded-[7px] text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-bold"
            >
              ✕
            </button>
          </>
        )}
      </div>

      {devModeOpen && (
        <>
          {currentInspection && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none fixed z-[45] border border-[#0D99FF] shadow-[inset_0_0_0_1px_rgba(13,153,255,0.18)]"
                style={{
                  left: currentInspection.left,
                  top: currentInspection.top,
                  width: currentInspection.width,
                  height: currentInspection.height,
                }}
              />
              <div
                id="dev-mode-panel"
                data-dev-mode-ui
                role="status"
                aria-live="polite"
                className="pointer-events-none fixed z-[60] w-[min(17.5rem,calc(100vw-1rem))] rounded-[9px] bg-[#19191c] px-3 py-2.5 text-white shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                style={{
                  left: currentInspection.tooltipLeft,
                  top: currentInspection.tooltipTop,
                }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[12px] font-semibold">{currentInspection.tagName}</span>
                  <span className="text-[12px] tabular-nums text-[#b8b8bd]">
                    {Math.round(currentInspection.width)} × {Math.round(currentInspection.height)}
                  </span>
                </div>
                {currentInspection.kind === "Box" ? (
                  <div className="mt-2 truncate text-[11px] text-[#d4d4d8]">
                    Padding {currentInspection.padding} · Background {currentInspection.backgroundColor}
                  </div>
                ) : currentInspection.kind === "Image" ? (
                  <div className="mt-2 truncate text-[11px] text-[#d4d4d8]">
                    Alt: {currentInspection.imageAlt} · {currentInspection.imageSize}
                  </div>
                ) : (
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#d4d4d8]">
                    <span className="truncate">
                      {currentInspection.fontFamily} · {currentInspection.fontSize} · {currentInspection.fontWeight}
                    </span>
                    <span className="flex shrink-0 items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-[2px] border border-white/30"
                        style={{ backgroundColor: currentInspection.color }}
                      />
                      {currentInspection.color}
                    </span>
                  </div>
                )}
              </div>
            </>
          )}
          {!currentInspection && (
            <div
              id="dev-mode-panel"
              data-dev-mode-ui
              role="status"
              aria-live="polite"
              className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-1/2 z-[60] w-[min(19rem,calc(100vw-2rem))] -translate-x-1/2 rounded-[10px] border border-black/10 bg-[var(--bg2)] px-4 py-3 text-center text-[12px] text-[var(--ink)] shadow-[0_8px_24px_rgba(0,0,0,0.14)] dark:border-white/10"
            >
              Click any text or section to inspect its size and styles.
              <span className="mt-1 block text-[11px] text-[#85858b] dark:text-[#a1a1aa]">
                Press Esc to exit Dev Mode
              </span>
            </div>
          )}
        </>
      )}
    </>
  );
}
