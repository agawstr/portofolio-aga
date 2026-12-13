"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { ExperienceItem } from "@/data/profile";

export default function ExperienceList({ items }: { items: ExperienceItem[] }) {
  const [active, setActive] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setActive(null); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active]);

  return (
    <>
      <ol className="space-y-8">
        {items.map((e) => (
          <li key={e.id} className="grid gap-3 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
            <p className="text-sm text-muted">{e.period}</p>
            <div>
              <h3 className="text-lg">{e.role}</h3>
              <p className="text-muted">{e.org}</p>
              {e.points.length > 0 && (
                <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted">
                  {e.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              )}
              {e.link && (
                <a
                  href={e.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent transition-opacity hover:opacity-80"
                >
                  {e.link.label} ↗
                </a>
              )}
              {e.photos.length > 0 && (
                <div className={e.photos.length === 1 ? "mt-4 max-w-sm" : "mt-4 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4"}>
                  {e.photos.slice(0, 4).map((p) => (
                    <button
                      key={p.src}
                      type="button"
                      onClick={() => setActive(p)}
                      aria-label={`Open ${p.alt}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-sm border border-line/60 bg-bg2"
                    >
                      <Image
                        src={p.src}
                        alt={p.alt}
                        fill
                        unoptimized
                        loading="lazy"
                        sizes={e.photos.length === 1 ? "(min-width:640px) 384px, 90vw" : "(min-width:640px) 240px, 45vw"}
                        className={`object-cover transition-transform duration-500 group-hover:scale-105 ${p.pos ?? "object-[50%_25%]"}`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {active && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-50 flex flex-col bg-black text-white"
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setActive(null)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20"
            >
              <X size={20} />
            </button>
            <div className="relative flex-1 p-6 md:p-12" onClick={(ev) => ev.stopPropagation()}>
              <Image src={active.src} alt={active.alt} fill unoptimized sizes="100vw" priority className="object-contain p-6 md:p-14" />
            </div>
            <p className="px-6 pb-6 text-center text-sm text-white/75" onClick={(ev) => ev.stopPropagation()}>{active.alt}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
