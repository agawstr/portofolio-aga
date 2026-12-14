"use client";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Columns3, LayoutGrid, X } from "lucide-react";
import type { Photo } from "@/types";
import { photoCategories } from "@/data/photography";
import { cn } from "@/lib/utils";
const catsFor = (all: Photo[]) => ["all", ...photoCategories.filter((c) => all.some((p) => p.category === c))];
const dims = (p: Photo) => ({ width: p.width ?? 1600, height: p.height ?? 1067 });
const isSvg = (p: Photo) => p.src.endsWith(".svg");
const distribute = (items: Photo[], cols: number) => {
  const buckets: { photo: Photo; idx: number }[][] = Array.from({ length: cols }, () => []);
  const heights = Array(cols).fill(0);
  items.forEach((photo, idx) => {
    const { width, height } = dims(photo);
    let min = 0;
    for (let c = 1; c < cols; c++) if (heights[c] < heights[min]) min = c;
    buckets[min].push({ photo, idx });
    heights[min] += height / width;
  });
  return buckets;
};

export default function PhotoGallery({ photos }: { photos: Photo[] }) {
  const reduce = useReducedMotion();
  const [cat, setCat] = useState<string>("all");
  const [view, setView] = useState<"masonry" | "sheet">("masonry");
  const [idx, setIdx] = useState<number | null>(null);
  const cats = catsFor(photos);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("cat")?.toLowerCase();
    const activeCat = p && cats.includes(p) ? p : "all";
    if (activeCat !== "all") setCat(activeCat);
    const photoId = params.get("photo");
    if (photoId) {
      const targetList = activeCat === "all" ? photos : photos.filter((x) => x.category === activeCat);
      const found = targetList.findIndex((x) => x.id === photoId);
      if (found >= 0) setIdx(found);
    }
  }, []);
  const selectCat = (c: string) => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", c);
    window.history.replaceState(null, "", url.toString());
  };
  const list = cat === "all" ? photos : photos.filter((p) => p.category === cat);
  const syncPhotoUrl = useCallback((photoId: string | null) => {
    const url = new URL(window.location.href);
    if (photoId) url.searchParams.set("photo", photoId); else url.searchParams.delete("photo");
    window.history.replaceState(null, "", url.toString());
  }, []);
  const openPhoto = useCallback((i: number) => {
    setIdx(i);
    syncPhotoUrl(list[i]?.id ?? null);
  }, [list, syncPhotoUrl]);
  const close = useCallback(() => {
    setIdx(null);
    syncPhotoUrl(null);
  }, [syncPhotoUrl]);
  const step = useCallback((d: number) => {
    setIdx((i) => {
      if (i === null) return i;
      const next = (i + d + list.length) % list.length;
      syncPhotoUrl(list[next]?.id ?? null);
      return next;
    });
  }, [list, syncPhotoUrl]);
  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [idx, close, step]);
  // Fokus masuk ke lightbox saat dibuka, dan kembali ke foto asal saat ditutup.
  const dialog = useRef<HTMLDivElement | null>(null);
  const isOpen = idx !== null;
  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => dialog.current?.querySelector("button")?.focus());
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const els = Array.from(dialog.current?.querySelectorAll("button") ?? []);
      if (!els.length) return;
      e.preventDefault();
      const at = els.indexOf(document.activeElement as HTMLButtonElement);
      els[(at + (e.shiftKey ? -1 : 1) + els.length) % els.length].focus();
    };
    window.addEventListener("keydown", trap);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("keydown", trap); opener?.focus(); };
  }, [isOpen]);
  const cur = idx !== null ? list[idx] : null;
  const touchX = useRef(0);
  const curDims = cur ? dims(cur) : null;
  const curOrient = curDims ? (curDims.height > curDims.width ? "PORTRAIT" : curDims.width > curDims.height ? "LANDSCAPE" : "SQUARE") : "";
  return (
    <>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        {cats.length > 2 ? (
          <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
            {cats.map((c) => {
              const count = c === "all" ? photos.length : photos.filter((p) => p.category === c).length;
              return (
                <button key={c} onClick={() => selectCat(c)} aria-pressed={cat === c}
                  className={cn("relative inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm capitalize transition-colors duration-200 active:scale-95", cat === c ? "border-fg text-bg" : "glass text-muted hover:border-accent hover:text-fg")}>
                  {cat === c && <motion.span layoutId="photo-cat-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full bg-fg" />}
                  <span>{c}</span>
                  <span className={cn("font-mono text-[10px]", cat === c ? "text-bg/70" : "text-muted/70")}>{String(count).padStart(2, "0")}</span>
                </button>
              );
            })}
          </div>
        ) : <div />}
        <div role="group" aria-label="Gallery view mode" className="glass inline-flex rounded-full p-1">
          <button type="button" onClick={() => setView("masonry")} aria-pressed={view === "masonry"} title="Masonry view"
            className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors", view === "masonry" ? "bg-fg text-bg" : "text-muted hover:text-fg")}>
            <Columns3 size={13} /><span className="hidden sm:inline">Masonry</span>
          </button>
          <button type="button" onClick={() => setView("sheet")} aria-pressed={view === "sheet"} title="Contact sheet view"
            className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs transition-colors", view === "sheet" ? "bg-fg text-bg" : "text-muted hover:text-fg")}>
            <LayoutGrid size={13} /><span className="hidden sm:inline">Contact Sheet</span>
          </button>
        </div>
      </div>
      {list.length === 0 ? <p className="py-20 text-center text-muted">No photos in this category yet.</p> : view === "sheet" ? (
        <motion.div
          key={`sheet-${cat}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {list.map((p, i) => {
            const d = dims(p);
            const isTall = d.height > d.width && p.category !== "landscape";
            return (
              <motion.button
                key={p.id}
                type="button"
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, delay: Math.min(i * 0.025, 0.3), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openPhoto(i)}
                aria-label={`Open ${p.title}`}
                className="group flex flex-col overflow-hidden rounded-sm border border-line/60 bg-bg2/40 p-2 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#0b0a09] p-2">
                  <Image src={p.src} alt={p.alt} fill unoptimized loading="lazy" sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
                    className="object-contain p-1.5 transition-transform duration-500 group-hover:scale-[1.03]" />
                </div>
                <div className="mt-2 flex items-center justify-between px-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span>#{String(i + 1).padStart(2, "0")}</span>
                  <span className="truncate">{p.category}</span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      ) : (
        <motion.div
          key={`masonry-${cat}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="columns-1 gap-4 sm:columns-2 lg:hidden [&>*]:mb-4">
            {list.map((p, i) => (
              <motion.button
                key={p.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: Math.min(i * 0.03, 0.3), ease: [0.22, 1, 0.36, 1] }}
                onClick={() => openPhoto(i)}
                aria-label={`Open ${p.title}`}
                className="group relative block w-full overflow-hidden rounded-sm bg-bg2 text-left [break-inside:avoid]"
              >
                <Image src={p.src} alt={p.alt} {...dims(p)} unoptimized loading="lazy" sizes="(min-width:640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
                <span className="glass pointer-events-none absolute inset-x-3 bottom-3 translate-y-[140%] rounded-md px-3 py-2 text-xs opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"><span className="block font-medium">{p.title}</span><span className="block capitalize text-muted">{p.category}</span></span>
                {p.placeholder && <span className="absolute left-2 top-2 rounded bg-bg/80 px-2 py-0.5 text-[10px] tracking-widest text-muted">PLACEHOLDER</span>}
              </motion.button>
            ))}
          </div>
          <div className="hidden lg:grid lg:grid-cols-3 lg:items-start lg:gap-4">
            {distribute(list, 3).map((col, ci) => (
              <div key={ci} className="flex flex-col gap-4">
                {col.map(({ photo: p, idx: i }) => (
                  <motion.button
                    key={p.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(i * 0.028, 0.35), ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => openPhoto(i)}
                    aria-label={`Open ${p.title}`}
                    className="group relative block w-full overflow-hidden rounded-sm bg-bg2 text-left"
                  >
                    <Image src={p.src} alt={p.alt} {...dims(p)} unoptimized loading="lazy" sizes="33vw"
                      className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]" />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/80" />
                      <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/80" />
                      <span className="absolute left-2 top-1.5 text-[10px] tracking-[0.18em] text-white/85">#{String(i + 1).padStart(2, "0")}</span>
                    </span>
                    <span className="glass pointer-events-none absolute inset-x-3 bottom-3 translate-y-[140%] rounded-md px-3 py-2 text-xs opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"><span className="block font-medium">{p.title}</span><span className="block capitalize text-muted">{p.category}</span></span>
                    {p.placeholder && <span className="absolute left-2 top-2 rounded bg-bg/80 px-2 py-0.5 text-[10px] tracking-widest text-muted">PLACEHOLDER</span>}
                  </motion.button>
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      )}
      <AnimatePresence>
        {cur && (
          <motion.div ref={dialog} role="dialog" aria-modal="true" aria-label={cur.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-black text-white" onClick={close}
            onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touchX.current; if (Math.abs(d) > 50) step(d > 0 ? -1 : 1); }}>
            <span className="pointer-events-none absolute left-5 top-6 z-10 font-mono text-xs tracking-[0.2em] text-white/60">
              {String((idx ?? 0) + 1).padStart(2, "0")} / {String(list.length).padStart(2, "0")}
            </span>
            <button aria-label="Close" onClick={close} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20"><X size={20} /></button>
            <button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 sm:grid"><ChevronLeft /></button>
            <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 sm:grid"><ChevronRight /></button>
            <motion.div
              key={cur.id}
              initial={reduce ? false : { opacity: 0, filter: "brightness(0.45) contrast(1.12)", scale: 0.985 }}
              animate={{ opacity: 1, filter: "brightness(1) contrast(1)", scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex-1 p-4 sm:p-6 md:p-12"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={cur.src} alt={cur.alt} fill unoptimized sizes="100vw" priority className="object-contain p-2 sm:p-6 md:p-14" />
            </motion.div>
            <div className="flex items-center justify-between gap-4 px-6 pb-6 sm:block sm:text-center" onClick={(e) => e.stopPropagation()}>
              <button aria-label="Previous photo" onClick={() => step(-1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:hidden"><ChevronLeft size={18} /></button>
              <div className="min-w-0 text-center">
                <p className="truncate font-serif text-lg sm:text-xl">{cur.title}{cur.year ? ` · ${cur.year}` : ""}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-widest text-white/60">
                  {cur.category.toUpperCase() === curOrient ? cur.category : `${cur.category} · ${curOrient}`} · #{String((idx ?? 0) + 1).padStart(2, "0")}/{String(list.length).padStart(2, "0")}
                </p>
                {cur.caption && <p className="mt-2 text-sm text-white/70">{cur.caption}</p>}
              </div>
              <button aria-label="Next photo" onClick={() => step(1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:hidden"><ChevronRight size={18} /></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
