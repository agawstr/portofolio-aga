"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Photo } from "@/types";

export default function HomeFilmstrip({ photos }: { photos: Photo[] }) {
  const n = photos.length;
  const items = n > 0 ? [...photos, ...photos, ...photos] : [];
  const trackRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const paused = useRef(false);
  const interacted = useRef(false);
  const settleTimer = useRef<number | null>(null);
  const [rawIdx, setRawIdx] = useState(n);

  const getStep = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.children.length < 2) return 0;
    const a = el.children[0] as HTMLElement;
    const b = el.children[1] as HTMLElement;
    return b.offsetLeft - a.offsetLeft;
  }, []);

  const centerCard = useCallback((idx: number, behavior: ScrollBehavior = "smooth") => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (!card) return;
    const target = card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2;
    el.scrollTo({ left: target, behavior });
  }, []);

  // Initialize cleanly on the first card of the middle copy
  useEffect(() => {
    if (!n) return;
    const id = requestAnimationFrame(() => centerCard(n, "instant" as ScrollBehavior));
    return () => cancelAnimationFrame(id);
  }, [n, centerCard]);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || !n) return;
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = rawIdx;
    let bestDist = Infinity;
    for (let i = 0; i < el.children.length; i++) {
      const child = el.children[i] as HTMLElement;
      const c = child.offsetLeft + child.offsetWidth / 2;
      const d = Math.abs(c - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    }
    setRawIdx(best);

    // Silently recycle back into the middle copy once scroll settles
    if (settleTimer.current) window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(() => {
      const step = getStep();
      if (!step || drag.current.active) return;
      if (best < n) {
        el.scrollLeft += n * step;
        setRawIdx(best + n);
      } else if (best >= 2 * n) {
        el.scrollLeft -= n * step;
        setRawIdx(best - n);
      }
    }, 140);
  }, [n, rawIdx, getStep]);

  const stepBy = useCallback((dir: -1 | 1) => {
    if (!n) return;
    const next = Math.max(0, Math.min(items.length - 1, rawIdx + dir));
    centerCard(next, "smooth");
  }, [n, items.length, rawIdx, centerCard]);

  // Gentle auto-advance; stops permanently after first user interaction
  useEffect(() => {
    if (n <= 1 || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (paused.current || interacted.current || drag.current.active) return;
      stepBy(1);
    }, 3400);
    return () => window.clearInterval(id);
  }, [n, stepBy]);

  useEffect(() => {
    return () => {
      if (settleTimer.current) window.clearTimeout(settleTimer.current);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = trackRef.current;
    if (!el) return;
    drag.current = { active: true, moved: false, startX: e.clientX, startScroll: el.scrollLeft };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 6) {
      drag.current.moved = true;
      interacted.current = true;
    }
    el.scrollLeft = drag.current.startScroll - dx;
  };

  const onPointerUp = () => {
    drag.current.active = false;
  };

  const activeLogical = n ? ((rawIdx % n) + n) % n : 0;

  return (
    <div
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
      onTouchStart={() => { paused.current = true; interacted.current = true; }}
      onTouchEnd={() => { paused.current = false; }}
      onFocusCapture={() => { paused.current = true; }}
      onBlurCapture={() => { paused.current = false; }}
    >
      <div className="mb-6 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
          <span className="text-[#ede8df]">{String(activeLogical + 1).padStart(2, "0")}</span>
          {" / "}
          {String(n).padStart(2, "0")}
          <span className="ml-3 hidden text-white/40 sm:inline">Drag or use arrows</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => { interacted.current = true; stepBy(-1); }}
            aria-label="Previous photo"
            className="grid h-9 w-9 select-none place-items-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-[#e5372e] hover:text-white"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => { interacted.current = true; stepBy(1); }}
            aria-label="Next photo"
            className="grid h-9 w-9 select-none place-items-center rounded-sm border border-white/15 text-white/80 transition-colors hover:border-[#e5372e] hover:text-white"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={handleScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto py-2 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, i) => {
          const isCenter = i === rawIdx;
          const isDuplicate = i < n || i >= 2 * n;
          const num = ((i % n) + n) % n;
          return (
            <Link
              key={`${p.id}-${i}`}
              href={`/photography?photo=${encodeURIComponent(p.id)}`}
              draggable={false}
              aria-hidden={isDuplicate || undefined}
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={(e) => {
                if (drag.current.moved) {
                  e.preventDefault();
                  drag.current.moved = false;
                  return;
                }
                if (!isCenter) {
                  e.preventDefault();
                  interacted.current = true;
                  centerCard(i, "smooth");
                }
              }}
              aria-label={`Open photography gallery — ${p.title}`}
              className={`group relative aspect-[3/2] w-[82vw] max-w-[640px] shrink-0 snap-center overflow-hidden rounded-md bg-white/5 ring-1 ring-inset transition-all duration-500 sm:w-[66vw] md:w-[54vw] lg:w-[48vw] ${
                isCenter
                  ? "scale-100 opacity-100 ring-white/25"
                  : "scale-[0.95] opacity-40 ring-white/10 hover:opacity-70"
              }`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                unoptimized
                sizes="(min-width:1024px) 48vw, (min-width:768px) 54vw, 82vw"
                className={`pointer-events-none select-none object-cover transition-transform duration-700 group-hover:scale-[1.03] ${p.category === "portrait" ? "object-[50%_20%]" : "object-center"}`}
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <span aria-hidden="true" className={`pointer-events-none absolute inset-3 transition-opacity duration-300 ${isCenter ? "opacity-80 group-hover:opacity-100" : "opacity-0"}`}>
                <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/80" />
                <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/80" />
                <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/80" />
                <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/80" />
              </span>
              <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/90">
                <span className="shrink-0 text-[#e5372e]">#{String(num + 1).padStart(2, "0")}</span>
                <span className="truncate text-right">{p.title}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
