"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, Copy, Moon, Search, Sun } from "lucide-react";
import { nav } from "@/data/navigation";
import { projects } from "@/data/projects";
import { photoCategories, photos } from "@/data/photography";
import { profile } from "@/data/profile";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [idx, setIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    setQ("");
    setIdx(0);
    const id = requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => { cancelAnimationFrame(id); document.body.style.overflow = ""; };
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => { setOpen(false); router.push(href); };
    const ext = (href: string) => () => { setOpen(false); window.open(href, "_blank", "noopener,noreferrer"); };
    const list: Item[] = [
      ...nav.map((n) => ({ id: `nav-${n.href}`, group: "Pages", label: n.label, hint: n.href, run: go(n.href) })),
      ...projects.map((p) => ({ id: `proj-${p.id}`, group: "Projects", label: p.name, hint: p.filter, run: go(`/projects/${p.id}`) })),
      ...photoCategories
        .filter((c) => photos.some((p) => p.category === c))
        .map((c) => ({ id: `cat-${c}`, group: "Photography", label: `Photography: ${c[0].toUpperCase()}${c.slice(1)}`, hint: `${photos.filter((p) => p.category === c).length} frames`, run: go(`/photography?cat=${c}`) })),
      {
        id: "act-theme",
        group: "Actions",
        label: resolvedTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        run: () => { setTheme(resolvedTheme === "dark" ? "light" : "dark"); setOpen(false); },
      },
      {
        id: "act-copy",
        group: "Actions",
        label: copied ? "Email Copied!" : `Copy Email (${profile.email})`,
        run: async () => {
          try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => { setCopied(false); setOpen(false); }, 700); }
          catch { setOpen(false); }
        },
      },
    ];
    if (profile.github) list.push({ id: "ext-gh", group: "Links", label: "GitHub", hint: "agawstr", run: ext(profile.github) });
    if (profile.linkedin) list.push({ id: "ext-li", group: "Links", label: "LinkedIn", run: ext(profile.linkedin) });
    if (profile.instagram) list.push({ id: "ext-ig", group: "Links", label: "Instagram", hint: "@agawstr", run: ext(profile.instagram) });
    return list;
  }, [router, resolvedTheme, setTheme, copied]);

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""}`.toLowerCase().includes(t)) : items;
  }, [items, q]);

  useEffect(() => { setIdx(0); }, [q]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setIdx((i) => (i + 1) % filtered.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIdx((i) => (i - 1 + filtered.length) % filtered.length); }
    else if (e.key === "Enter") { e.preventDefault(); filtered[idx]?.run(); }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open quick command menu"
        className="glass hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs text-muted transition-colors hover:border-accent hover:text-fg lg:inline-flex"
      >
        <Search size={13} />
        <span>Quick jump</span>
        <kbd className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted">Ctrl K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[14vh] backdrop-blur-sm"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-bg shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
                <Search size={16} className="shrink-0 text-muted" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  onKeyDown={onInputKey}
                  placeholder="Jump to page, project, or action..."
                  className="w-full bg-transparent text-sm text-fg outline-none placeholder:text-muted"
                />
                <kbd className="rounded border border-line px-1.5 py-0.5 text-[10px] text-muted">ESC</kbd>
              </div>
              <ul className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 ? (
                  <li className="px-3 py-8 text-center text-sm text-muted">No matching results.</li>
                ) : (
                  filtered.map((item, i) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onMouseEnter={() => setIdx(i)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${i === idx ? "bg-accent/15 text-fg" : "text-muted hover:text-fg"}`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          {item.id === "act-theme" ? (resolvedTheme === "dark" ? <Sun size={14} className="text-accent" /> : <Moon size={14} className="text-accent" />)
                            : item.id === "act-copy" ? (copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />)
                            : <ArrowRight size={14} className={i === idx ? "text-accent" : "opacity-40"} />}
                          <span className="truncate font-medium">{item.label}</span>
                        </span>
                        <span className="ml-3 shrink-0 text-[11px] uppercase tracking-wider text-muted">{item.hint ?? item.group}</span>
                      </button>
                    </li>
                  ))
                )}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
