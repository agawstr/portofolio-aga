import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/ui/Primitives";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.id }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.id === slug);
  return p ? { title: `${p.name} — Damar Tyaga Wistara`, description: p.description } : {};
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.id === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  return (
    <Container className="pt-12 md:pt-20">
      <Link href="/projects" className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
        <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" /> All projects
      </Link>
      <h1 className="mt-8 break-words font-serif text-4xl sm:text-5xl md:text-7xl">{p.name}</h1>
      <dl className="mt-8 grid gap-6 border-y border-line/70 py-5 text-sm sm:grid-cols-3">
        <div><dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Category</dt><dd className="mt-1 text-fg">{p.category}</dd></div>
        {p.role && <div><dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Role</dt><dd className="mt-1 text-fg">{p.role}</dd></div>}
        <div><dt className="text-[11px] uppercase tracking-[0.16em] text-muted">Stack</dt><dd className="mt-1 text-fg">{p.tech.join(" · ")}</dd></div>
      </dl>
      <p className="mt-8 max-w-2xl leading-relaxed text-muted">{p.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        {p.live && <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm text-bg transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent">Live Demo <ArrowUpRight size={16} /></a>}
        {p.github && <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"><Github size={16} /> GitHub</a>}
      </div>
      <div className="mt-12 rounded-2xl border border-line/80 bg-[#0a0b10] p-2 shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_32px_80px_-32px_rgb(0_0_0/0.6)] sm:p-3">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0c0d12]">
          <Image src={p.image} alt={`${p.name} preview`} fill priority unoptimized sizes="(min-width:1280px) 1200px, 100vw" className="object-contain" />
        </div>
      </div>
      {p.story && (
        <div className="mt-16 space-y-10">
          {p.story.map((s) => (
            <section key={s.label} className="grid gap-3 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
              <h2 className="text-xs uppercase tracking-[0.14em] text-muted !font-normal">{s.label}</h2>
              <p className="max-w-2xl leading-relaxed">{s.text}</p>
            </section>
          ))}
        </div>
      )}
      <Link href={`/projects/${next.id}`} className="group mt-20 block border-t border-line pt-8">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Next project</p>
        <p className="mt-2 inline-flex flex-wrap items-center gap-3 break-words font-serif text-3xl transition-colors group-hover:text-accent md:text-5xl">{next.name} <ArrowRight className="shrink-0 transition-transform duration-300 group-hover:translate-x-2" /></p>
      </Link>
    </Container>
  );
}
