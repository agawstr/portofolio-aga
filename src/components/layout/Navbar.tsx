"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { nav } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import CommandPalette from "@/components/ui/CommandPalette";

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = mounted && resolvedTheme === "dark";
  return (
    <button aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} onClick={() => setTheme(dark ? "light" : "dark")}
      className="grid h-9 w-9 place-items-center rounded-full glass transition-transform duration-300 hover:rotate-[20deg] hover:border-accent active:scale-90">
      {mounted ? (dark ? <Sun size={16} /> : <Moon size={16} />) : <span className="h-4 w-4" />}
    </button>
  );
}

export default function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h));
  return (
    <>
      <header className={cn("sticky top-0 z-40 border-b border-line/70 backdrop-blur-2xl backdrop-saturate-150 transition-colors", open ? "bg-bg" : "bg-bg/80")}>
        <div className="mx-auto flex h-16 max-w-page items-center justify-between px-6 md:px-10">
          <Link href="/" className="text-xs font-medium tracking-[0.14em] sm:text-sm sm:tracking-[0.2em]">{profile.short}</Link>
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
                className={cn("group relative py-1 text-sm transition-all duration-200 hover:-translate-y-0.5", active(n.href) ? "text-fg" : "text-muted hover:text-fg")}>
                {n.label}
                <span className={cn("absolute -bottom-0.5 left-0 h-px w-full origin-left bg-accent transition-transform duration-300", active(n.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100")} />
              </Link>
            ))}
            <CommandPalette />
            <ThemeToggle />
          </nav>
          <div className="flex items-center gap-3 md:hidden">
            <ThemeToggle />
            <button aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}
              className="grid h-9 w-9 place-items-center rounded-full glass transition-transform duration-200 active:scale-90">{open ? <X size={16} /> : <Menu size={16} />}</button>
          </div>
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={reduce ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduce ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-40 overflow-hidden border-t border-line bg-bg px-6 md:hidden"
            >
              <div className="py-4">
                {nav.map((n) => (
                  <Link key={n.href} href={n.href} onClick={() => setOpen(false)} aria-current={active(n.href) ? "page" : undefined} className={cn("block py-3 font-serif text-2xl transition-colors", active(n.href) ? "text-accent" : "text-fg hover:text-accent")}>{n.label}</Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-16 z-30 bg-black/55 backdrop-blur-sm md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
