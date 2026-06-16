"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

type CursorMode = "default" | "hover" | "text";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [hoverLabel, setHoverLabel] = useState("");
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const [isClicking, setIsClicking] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const rafId = useRef<number>(0);
  const rotation = useRef(0);

  const animate = useCallback(() => {
    pos.current.x += (target.current.x - pos.current.x) * 0.12;
    pos.current.y += (target.current.y - pos.current.y) * 0.12;

    rotation.current += mode === "hover" ? 2.5 : 0.8;

    if (cursorRef.current) {
      cursorRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
    }
    if (dotRef.current) {
      dotRef.current.style.transform = `translate(${target.current.x}px, ${target.current.y}px)`;
    }
    if (trailRef.current) {
      trailRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
    }
    if (ringRef.current) {
      ringRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) rotate(${rotation.current}deg)`;
    }

    rafId.current = requestAnimationFrame(animate);
  }, [mode]);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.innerWidth < 768;
    setIsMobile(coarse || narrow);

    if (coarse || narrow) return;

    setIsVisible(true);
    rafId.current = requestAnimationFrame(animate);

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const onClick = (e: MouseEvent) => {
      setIsClicking(true);
      setTimeout(() => setIsClicking(false), 150);
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 700);
    };

    const onEnter = () => setIsVisible(true);
    const onLeave = () => setIsVisible(false);

    const resolveMode = (el: HTMLElement): CursorMode => {
      if (el.closest("input, textarea, [contenteditable]")) return "text";
      if (el.closest("[data-cursor], a, button")) return "hover";
      return "default";
    };

    const handleHoverStart = (e: Event) => {
      const el = e.target as HTMLElement;
      const interactive = el.closest("[data-cursor], a, button, input, textarea");
      if (interactive) {
        setMode(resolveMode(el));
        setHoverLabel(
          interactive.getAttribute("data-cursor-label") ||
            (interactive.tagName === "A" ? "Link" : "")
        );
      }
    };

    const handleHoverEnd = (e: Event) => {
      const el = e.target as HTMLElement;
      const interactive = el.closest("[data-cursor], a, button, input, textarea");
      if (interactive) {
        setMode("default");
        setHoverLabel("");
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);
    window.addEventListener("mouseenter", onEnter);
    window.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover", handleHoverStart);
    document.addEventListener("mouseout", handleHoverEnd);

    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
      window.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover", handleHoverStart);
      document.removeEventListener("mouseout", handleHoverEnd);
    };
  }, [animate]);

  if (isMobile) return null;

  const ringSize =
    mode === "hover" ? 72 : mode === "text" ? 48 : isClicking ? 24 : 40;
  const accentColor =
    mode === "hover" ? "#84cc16" : mode === "text" ? "#ec4899" : "#3b82f6";

  return (
    <>
      {/* Glow aura */}
      <div
        ref={trailRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9997] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ opacity: isVisible ? 0.35 : 0 }}
      >
        <div
          className="h-40 w-40 rounded-full blur-3xl transition-colors duration-300"
          style={{
            background: `radial-gradient(circle, ${accentColor}66 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Orbital ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          width: ringSize + 20,
          height: ringSize + 20,
        }}
      >
        <div
          className="absolute inset-0 rounded-full border border-dashed transition-colors duration-300"
          style={{ borderColor: `${accentColor}44` }}
        />
        <div
          className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full transition-colors duration-300"
          style={{ background: accentColor, boxShadow: `0 0 8px ${accentColor}` }}
        />
      </div>

      {/* Main cursor — crosshair + initials */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-[width,height,opacity] duration-200 ease-out"
        style={{
          opacity: isVisible ? 1 : 0,
          width: ringSize,
          height: ringSize,
        }}
      >
        {/* Crosshair lines */}
        <div
          className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 transition-colors duration-300"
          style={{ background: `${accentColor}66` }}
        />
        <div
          className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 transition-colors duration-300"
          style={{ background: `${accentColor}66` }}
        />

        {/* Outer ring */}
        <div
          className="absolute inset-0 rounded-full border transition-all duration-300"
          style={{
            borderColor: accentColor,
            background:
              mode === "hover"
                ? `${accentColor}15`
                : mode === "text"
                  ? `${accentColor}10`
                  : "transparent",
            transform: isClicking ? "scale(0.85)" : "scale(1)",
          }}
        />

        {/* AS initials — personalized mark */}
        {mode !== "text" && (
          <span
            className="absolute inset-0 flex items-center justify-center font-mono text-[9px] font-bold tracking-tighter transition-all duration-300"
            style={{
              color: accentColor,
              opacity: mode === "hover" ? 0 : 0.7,
              transform: mode === "hover" ? "scale(0)" : "scale(1)",
            }}
          >
            AS
          </span>
        )}

        {/* Text mode caret */}
        {mode === "text" && (
          <div
            className="absolute top-1/2 left-1/2 h-5 w-0.5 -translate-x-1/2 -translate-y-1/2 animate-pulse"
            style={{ background: accentColor }}
          />
        )}

        {/* Hover label */}
        {hoverLabel && mode === "hover" && (
          <span
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-wider uppercase"
            style={{
              color: accentColor,
              borderColor: `${accentColor}44`,
              background: `${accentColor}11`,
            }}
          >
            {hoverLabel}
          </span>
        )}
      </div>

      {/* Center precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <div
          className="rounded-full transition-all duration-200"
          style={{
            width: isClicking ? 6 : 4,
            height: isClicking ? 6 : 4,
            background: accentColor,
            boxShadow: `0 0 6px ${accentColor}`,
          }}
        />
      </div>

      {/* Click ripples — hex burst */}
      {ripples.map((r) => (
        <div
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none fixed z-[9995] -translate-x-1/2 -translate-y-1/2"
          style={{ left: r.x, top: r.y }}
        >
          <div
            className="h-6 w-6 rounded-full border-2"
            style={{
              borderColor: accentColor,
              animation: "ripple 0.7s ease-out forwards",
            }}
          />
          <div
            className="absolute inset-0 h-6 w-6 rotate-45 border border-dashed"
            style={{
              borderColor: `${accentColor}88`,
              animation: "ripple 0.7s ease-out 0.05s forwards",
            }}
          />
        </div>
      ))}
    </>
  );
}
