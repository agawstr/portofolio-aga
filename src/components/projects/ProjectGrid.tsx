"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { cn } from "@/lib/utils";
const allFilters = ["All", "Web Development", "UI/UX", "Mobile Application", "AI & Innovation"] as const;
const filters = allFilters.filter((x) => x === "All" || projects.some((p) => p.filter === x));
export default function ProjectGrid() {
  const [f, setF] = useState<string>("All");
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("filter");
    const match = filters.find((x) => x.toLowerCase() === q?.toLowerCase());
    if (match) setF(match);
  }, []);
  const selectF = (x: string) => {
    setF(x);
    const url = new URL(window.location.href);
    if (x === "All") url.searchParams.delete("filter"); else url.searchParams.set("filter", x);
    window.history.replaceState(null, "", url.toString());
  };
  const list = f === "All" ? projects : projects.filter((p) => p.filter === f);
  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-2">
        {filters.map((x) => (
          <button key={x} onClick={() => selectF(x)} aria-pressed={f === x}
            className={cn("relative rounded-full border px-4 py-1.5 text-sm transition-colors duration-200 active:scale-95", f === x ? "border-fg text-bg" : "glass text-muted hover:border-accent hover:text-fg")}>
            {f === x && <motion.span layoutId="proj-filter-pill" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 -z-10 rounded-full bg-fg" />}
            {x}
          </button>
        ))}
      </div>
      {list.length === 0 && <p className="text-muted">No projects in this category yet.</p>}
      <motion.div layout className="grid gap-6 md:grid-cols-2 md:gap-8">
        <AnimatePresence initial={false} mode="popLayout">
          {list.map((p, i) => {
            const full = list.length > 1 && list.length % 2 === 1 && i === 0;
            return (
              <motion.div key={p.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={full ? "h-full md:col-span-2" : "h-full"}>
                <ProjectCard p={p} large={full} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
