"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Photo } from "@/types";

export default function HomeFilmstrip({ photos }: { photos: Photo[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const drag = useRef({ active: false, moved: false, startX: 0, startScroll: 0 });
  const paused = useRef(false);
  const [active, setActive] = useState(0);

  const getMetrics = () => {
    const el = trackRef.current;
    if (!el) return null;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = (firstCard?.offsetWidth ?? 480) + 16;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    return { el, step, maxScroll };
  };

  const syncIndex = () => {
    const m = getMetrics();
    if (!m || !photos.length) return;
    if (m.maxScroll > 0 && m.el.scrollLeft >= m.maxScroll - 12) {
      setActive(photos.length - 1);
      return;
    }
    const idx = Math.round(m.el.scrollLeft / m.step);
    setActive(Math.max(0, Math.min(photos.length - 1, idx)));
  };

  const scrollByCard = (dir: -1 | 1, loop = false) => {
    const m = getMetrics();
    if (!m || m.maxScroll <= 0) return;
    const { el, step, maxScroll } = m;

    if (dir === 1) {
      if (el.scrollLeft >= maxScroll - 12) {
        if (loop) el.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
      const next = el.scrollLeft + step;
      // Avoid a tiny awkward leftover scroll on the final step
      const target = maxScroll - next < step * 0.45 ? maxScroll : next;
      el.scrollTo({ left: target, behavior: "smooth" });
    } else {
      const prev = Math.max(0, el.scrollLeft - step);
      const target = prev < step * 0.45 ? 0 : prev;
      el.scrollTo({ left: target, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (photos.length <= 1 || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (paused.current || drag.current.active) return;
      scrollByCard(1, true);
    }, 2600);
    return () => window.clearInterval(id);
  }, [photos.length]);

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
    if (Math.abs(dx) > 6) drag.current.moved = true;
    el.scrollLeft = drag.current.startScroll - dx;
  };

  const onPointerUp = () => {
    drag.current.active = false;
  };

  return (
    <div
      onMouseEnter={() => { paused.current = true; }}
      onMouseLeave={() => { paused.current = false; }}
      onTouchStart={() => { paused.current = true; }}
      onTouchEnd={() => { paused.current = false; }}
      onFocusCapture={() => { paused.current = true; }}
      onBlurCapture={() => { paused.current = false; }}
    >
      <div className="mb-5 flex items-center justify-between">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
          <span className="text-[#ede8df]">{String(active + 1).padStart(2, "0")}</span>
          {" / "}
          {String(photos.length).padStart(2, "0")}
          <span className="ml-3 hidden text-white/40 sm:inline">Drag or scroll</span>
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={active === 0}
            aria-label="Previous photo"
            className="grid h-9 w-9 select-none place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#e5372e] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={active === photos.length - 1}
            aria-label="Next photo"
            className="grid h-9 w-9 select-none place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#e5372e] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={syncIndex}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        className="flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto pb-2 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <Link
            key={p.id}
            href="/photography"
            draggable={false}
            onClick={(e) => {
              if (drag.current.moved) {
                e.preventDefault();
                drag.current.moved = false;
              }
            }}
            aria-label={`Open photography gallery — ${p.title}`}
            className="group relative aspect-[3/2] w-[84vw] max-w-[620px] shrink-0 snap-start overflow-hidden rounded-md bg-white/5 ring-1 ring-inset ring-white/10 sm:w-[66vw] md:w-[50vw] lg:w-[44vw]"
          >
            <Image
              src={p.src}
              alt={p.alt}
              fill
              unoptimized
              sizes="(min-width:1024px) 44vw, (min-width:768px) 50vw, 84vw"
              className={`pointer-events-none select-none object-cover transition-transform duration-700 group-hover:scale-[1.03] ${p.category === "portrait" ? "object-[50%_20%]" : "object-center"}`}
            />
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span aria-hidden="true" className="pointer-events-none absolute inset-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/80" />
              <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/80" />
              <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/80" />
              <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/80" />
            </span>
            <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85">
              <span className="shrink-0 text-[#e5372e]">#{String(i + 1).padStart(2, "0")}</span>
              <span className="truncate text-right">{p.title}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
