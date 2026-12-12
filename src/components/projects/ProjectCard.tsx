import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/types";
export default function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="group -m-3 flex h-full flex-col rounded-lg border border-transparent p-3 transition-colors duration-300 hover:border-line/70 hover:bg-bg2/50 hover:backdrop-blur-md">
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-bg2">
        <Image src={p.image} alt={`${p.name} preview`} fill unoptimized={p.image.endsWith(".svg")} sizes="(min-width:768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">{p.category}</p>
        <h3 className="mt-2 font-serif text-3xl">{p.name}</h3>
        {p.role && <p className="mt-1 text-xs text-muted">Role: {p.role}</p>}
        <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted">{t}</li>)}
        </ul>
        <div className="mt-auto flex gap-5 pt-6 text-sm">
          {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">Live Demo <ArrowUpRight size={14} /></a>}
          {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent"><Github size={14} /> GitHub</a>}
        </div>
      </div>
    </article>
  );
}
