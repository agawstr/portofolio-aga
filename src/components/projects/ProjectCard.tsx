import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/types";
import { cn } from "@/lib/utils";
import Curtain from "@/components/ui/Curtain";
export default function ProjectCard({ p, large = false, index }: { p: Project; large?: boolean; index?: number }) {
  return (
    <article className={cn("card-sheen group flex h-full flex-col rounded-xl border border-line/80 bg-bg2/80 p-4 shadow-[inset_0_1px_0_rgb(255_255_255/0.06),0_12px_32px_-20px_rgb(0_0_0/0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-bg2 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_24px_52px_-24px_rgb(var(--accent)/0.38)]", large && "lg:grid lg:grid-cols-5 lg:items-center lg:gap-10")}>
      <Curtain className={cn("relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md bg-bg2 ring-1 ring-inset ring-white/10", large && "lg:col-span-3")}>
        <Image src={p.image} alt={`${p.name} preview`} fill unoptimized sizes={large ? "(min-width:1024px) 60vw, 100vw" : "(min-width:768px) 50vw, 100vw"}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className="glass pointer-events-none absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-fg/90">{p.filter}</span>
      </Curtain>
      <div className={cn("flex min-w-0 flex-1 flex-col pt-5", large && "lg:col-span-2 lg:pt-0")}>
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-xs uppercase tracking-[0.14em] text-muted">{p.category}</p>
          {typeof index === "number" && (
            <span className="font-serif text-2xl italic leading-none text-accent/70">{String(index + 1).padStart(2, "0")}</span>
          )}
        </div>
        <h3 className={cn("mt-2 break-words font-serif", large ? "text-3xl lg:text-4xl" : "text-2xl sm:text-3xl")}>{p.name}</h3>
        {p.role && <p className="mt-1 text-xs text-muted">Role: {p.role}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</li>)}
        </ul>
        <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 pt-6 text-sm">
          {p.story && <Link href={`/projects/${p.id}`} className="group/link inline-flex items-center gap-1 transition-colors hover:text-accent">Details <ArrowRight size={14} className="transition-transform duration-300 group-hover/link:translate-x-1" /></Link>}
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1 transition-colors hover:text-accent">Live Demo <ArrowUpRight size={14} className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" /></a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1 transition-colors hover:text-accent"><Github size={14} className="transition-transform duration-300 group-hover/link:scale-110" /> GitHub</a>}
        </div>
      </div>
    </article>
  );
}
