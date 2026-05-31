import React, { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState<"default" | "pointer" | "action" | "drink">("default");
  const [cursorText, setCursorText] = useState("");

  useEffect(() => {
    // Current coords of cursor
    let mouseX = 0;
    let mouseY = 0;

    // Direct position of ring (lerped delay)
    let ringX = 0;
    let ringY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Update inner dot immediately for 0ms lag appearance
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      // Check current hover elements
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const isClickable = 
        target.closest("button") || 
        target.closest("a") || 
        target.closest("select") || 
        target.closest('[role="button"]') ||
        target.closest(".cursor-pointer");

      const isSelectAction = target.closest('[id^="product-card-"]') || target.closest("#hero-right-can");
      const isDetailsModal = target.closest('[id^="details-modal-"]');

      if (isSelectAction) {
        setHoverState("drink");
        setCursorText("DIAGNOSE");
      } else if (isClickable) {
        setHoverState("pointer");
        setCursorText("");
      } else {
        setHoverState("default");
        setCursorText("");
      }
    };

    const handleMouseDown = () => {
      if (cursorRingRef.current) {
        cursorRingRef.current.classList.add("scale-75", "opacity-50");
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.classList.add("scale-[0.6]");
      }
    };

    const handleMouseUp = () => {
      if (cursorRingRef.current) {
        cursorRingRef.current.classList.remove("scale-75", "opacity-50");
      }
      if (cursorDotRef.current) {
        cursorDotRef.current.classList.remove("scale-[0.6]");
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Lerping loop animation for smooth trail lag (0.08 speed lerping coefficient)
    let animationFrameId: number;
    const updateCursorTrail = () => {
      const lerpSpeed = 0.08;
      ringX += (mouseX - ringX) * lerpSpeed;
      ringY += (mouseY - ringY) * lerpSpeed;

      if (cursorRingRef.current) {
        cursorRingRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(updateCursorTrail);
    };

    animationFrameId = requestAnimationFrame(updateCursorTrail);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Root styling to hide physical browser cursor on desktop pointer devices */}
      <style>{`
        @media (min-width: 768px) {
          body, button, a, select, input, [role="button"], .cursor-pointer {
            cursor: none !important;
          }
        }
      `}</style>

      {/* Lag-free Zero Latency Center Dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-white rounded-full pointer-events-none z-[9999] hidden md:block -ml-0.75 -mt-0.75 mix-blend-difference transition-transform duration-200"
      />

      {/* Lagged Organic/Fluid Trailing Neon Ring */}
      <div
        ref={cursorRingRef}
        className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9998] hidden md:flex items-center justify-center -ml-5 -mt-5 transition-all duration-300 ease-out border ${
          hoverState === "pointer"
            ? "w-12 h-12 border-neon-cyan/80 bg-neon-cyan/5 shadow-[0_0_15px_rgba(0,242,255,0.4)]"
            : hoverState === "drink"
            ? "w-16 h-16 border-neon-purple bg-neon-purple/5 shadow-[0_0_20px_rgba(168,85,247,0.3)] scale-110"
            : "w-10 h-10 border-white/20 bg-transparent"
        }`}
      >
        {/* Descriptive micro tag overlay */}
        {cursorText && (
          <span className="font-mono text-[7px] text-neon-cyan font-black uppercase tracking-widest scale-90 whitespace-nowrap">
            {cursorText}
          </span>
        )}
      </div>
    </>
  );
}
