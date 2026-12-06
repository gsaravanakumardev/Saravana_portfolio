"use client";

import { useState, useEffect, useRef } from "react";

type ToolType = "move" | "frame" | "rect" | "pen" | "text" | "hand" | "comment";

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
}

export default function FigmaDock() {
  const [activeTool, setActiveTool] = useState<ToolType>("move");
  const [shapes, setShapes] = useState<DrawnShape[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentDraw, setCurrentDraw] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [penPoints, setPenPoints] = useState<string>("");
  const [commentOpen, setCommentOpen] = useState<{ id: string; x: number; y: number } | null>(null);
  const [commentText, setCommentText] = useState("");
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.dataset.tool = activeTool;
  }, [activeTool]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === "v" || e.key === "V") setActiveTool("move");
      else if (e.key === "f" || e.key === "F") setActiveTool("frame");
      else if (e.key === "r" || e.key === "R") setActiveTool("rect");
      else if (e.key === "p" || e.key === "P") setActiveTool("pen");
      else if (e.key === "t" || e.key === "T") setActiveTool("text");
      else if (e.key === "h" || e.key === "H") setActiveTool("hand");
      else if (e.key === "c" || e.key === "C") setActiveTool("comment");
      else if (e.key === "Escape") {
        setActiveTool("move");
        setCommentOpen(null);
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
      const newComment: DrawnShape = {
        id,
        type: "comment",
        x: startX,
        y: startY,
      };
      setShapes((prev) => [...prev, newComment]);
      setCommentOpen({ id, x: startX, y: startY });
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
                    setCommentOpen({ id: s.id, x: s.x, y: s.y });
                    setCommentText(s.text || "");
                  }}
                />

                {/* Comment preview tooltip on hover */}
                <div className="absolute left-10 top-0 hidden group-hover:flex items-center gap-2 bg-white dark:bg-[#19191c] border border-black/10 dark:border-white/10 rounded-[8px] px-3 py-1.5 shadow-xl whitespace-nowrap z-50">
                  <span className="text-[12px] font-medium text-[#121214] dark:text-[#f5f4f2]">{s.text}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShapes((prev) => prev.filter((item) => item.id !== s.id));
                    }}
                    className="text-[#85858b] dark:text-[#8f8e8b] hover:text-[#F24E1E] text-xs font-bold ml-1.5"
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
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!commentText.trim()) return;

                // Save comment text on the pin shape
                setShapes((prev) =>
                  prev.map((s) => (s.id === commentOpen.id ? { ...s, text: commentText.trim() } : s))
                );

                // Send comment via API
                fetch('/api/comment', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({
                    comment: commentText.trim(),
                    x: commentOpen.x,
                    y: commentOpen.y,
                  }),
                }).catch(console.error);

                setCommentOpen(null);
                setCommentText("");
              }}
              className="flex items-center gap-2 bg-white dark:bg-[#19191c] border-[1.5px] border-[#F24E1E] ring-[2.5px] ring-[#F24E1E]/20 rounded-full h-10 pl-4 pr-1.5 shadow-[0_4px_24px_rgba(0,0,0,0.15)] min-w-[280px] sm:min-w-[340px] transition-all"
            >
              <input
                type="text"
                autoFocus
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment"
                className="flex-1 bg-transparent border-none outline-none text-[13px] text-[#121214] dark:text-[#f5f4f2] placeholder:text-[#85858b] dark:placeholder:text-[#8f8e8b] min-w-0"
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    // Remove if no text, otherwise close
                    setShapes((prev) => prev.filter((s) => s.id !== commentOpen.id || s.text));
                    setCommentOpen(null);
                    setCommentText("");
                  }
                }}
              />
              <button
                type="submit"
                disabled={!commentText.trim()}
                aria-label="Send comment"
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all ${commentText.trim()
                  ? "bg-[#F24E1E] text-white hover:bg-[#DC414D] hover:scale-105 shadow-sm cursor-pointer"
                  : "bg-[#e5e5e7] dark:bg-[#2e2e32] text-[#a1a1aa] cursor-not-allowed"
                  }`}
              >
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 12V4M4 8l4-4 4 4" />
                </svg>
              </button>
            </form>
          </div>
        )}
      </div>

      {/* ── Figma Floating Toolbar Dock ── */}
      <div
        role="toolbar"
        aria-label="Figma tools dock"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-[2px] p-[3px] bg-white dark:bg-[#1e1e1f] border border-black/10 dark:border-white/10 rounded-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md transition-all duration-300"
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
    </>
  );
}
