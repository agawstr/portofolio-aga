"use client";
import { useEffect, useRef } from "react";

export default function GuitarString({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const state = useRef({ x: 500, y: 24, vy: 0, raf: 0, pulling: false });

  useEffect(() => {
    const s = state.current;
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf);
    };
  }, []);

  const draw = (x: number, y: number) => {
    pathRef.current?.setAttribute("d", `M 0 24 Q ${x.toFixed(1)} ${y.toFixed(1)} 1000 24`);
  };

  const release = () => {
    const s = state.current;
    s.pulling = false;
    if (s.raf) cancelAnimationFrame(s.raf);
    const step = () => {
      const dy = 24 - s.y;
      s.vy = (s.vy + dy * 0.28) * 0.84;
      s.y += s.vy;
      draw(s.x, s.y);
      if (Math.abs(dy) < 0.15 && Math.abs(s.vy) < 0.15) {
        s.y = 24;
        s.vy = 0;
        draw(500, 24);
        s.raf = 0;
        return;
      }
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;
    const s = state.current;
    if (s.raf) {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    }
    s.pulling = true;
    const relX = Math.max(0.08, Math.min(0.92, (e.clientX - rect.left) / rect.width));
    const relY = (e.clientY - rect.top) / rect.height;
    s.x = relX * 1000;
    s.y = 24 + Math.max(-16, Math.min(16, (relY - 0.5) * 34));
    draw(s.x, s.y);
  };

  return (
    <div className={`w-full select-none ${className}`} aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 1000 48"
        preserveAspectRatio="none"
        onPointerMove={onMove}
        onPointerLeave={release}
        className="h-12 w-full cursor-pointer overflow-visible text-line transition-colors duration-300 hover:text-accent/80"
      >
        <path
          ref={pathRef}
          d="M 0 24 Q 500 24 1000 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.25"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
