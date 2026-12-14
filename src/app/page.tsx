import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading, Button } from "@/components/ui/Primitives";
import Reveal from "@/components/ui/Reveal";
import Curtain from "@/components/ui/Curtain";
import GuitarString from "@/components/ui/GuitarString";
import HomeFilmstrip from "@/components/photography/HomeFilmstrip";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { photos } from "@/data/photography";
import { profile } from "@/data/profile";
export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const pool = photos.filter((p) => p.featured && p.id !== "concert-concert-06.webp");
  const sorted = [...pool].sort((a, b) => (a.id === "landscape-landscape-03.webp" ? -1 : b.id === "landscape-landscape-03.webp" ? 1 : 0));
  const pick = (sorted.length ? sorted : photos).slice(0, 5);
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="grid lg:h-[calc(100vh-4rem)] lg:min-h-[620px] lg:max-h-[860px] lg:grid-cols-12">
          <div className="order-last flex flex-col justify-between px-6 py-8 sm:px-10 md:py-12 lg:order-first lg:col-span-7 lg:py-12 lg:pl-[max(2.5rem,calc((100vw-72rem)/2+2.5rem))] lg:pr-12">
            <div className="my-auto">
              <p className="rise mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted md:mb-6">{profile.label}</p>
              <h1 className="font-serif text-4xl leading-[1.08] sm:text-6xl lg:text-6xl xl:text-7xl">
                {["I", "build", "web", "apps,"].map((w, i) => (
                  <span key={w} className="mr-[0.26em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                    <span className="word-rise" style={{ animationDelay: `${i * 55}ms` }}>{w}</span>
                  </span>
                ))}
                <br />
                <span className="text-muted">
                  {["and", "shoot"].map((w, i) => (
                    <span key={w} className="mr-[0.26em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                      <span className="word-rise" style={{ animationDelay: `${220 + i * 55}ms` }}>{w}</span>
                    </span>
                  ))}
                  {["stages,", "cars,", "and"].map((w, i) => (
                    <span key={w} className="mr-[0.26em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                      <span className="word-rise text-accent italic" style={{ animationDelay: `${330 + i * 50}ms` }}>{w}</span>
                    </span>
                  ))}
                  <span className="relative inline-block">
                    <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                      <span className="word-rise text-accent italic" style={{ animationDelay: "480ms" }}>sunsets.</span>
                    </span>
                    <svg aria-hidden="true" viewBox="0 0 140 12" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-accent">
                      <path d="M 2 8 Q 70 1 138 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="draw-line" />
                    </svg>
                  </span>
                </span>
              </h1>
              <p className="rise rise-3 mt-5 max-w-xl leading-relaxed text-muted md:mt-7">{profile.intro}</p>
              <div className="rise rise-4 mt-6 flex flex-wrap items-center gap-5 md:mt-8">
                <Button href="/projects">Explore My Projects</Button>
                <Link href="/photography" className="group inline-flex select-none items-center gap-2 text-sm font-medium text-fg transition-colors hover:text-accent">
                  View Photography
                  <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
              <p className="rise rise-4 mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                Open to internships
              </p>
            </div>
            <div className="rise rise-4 mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line/60 pt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted lg:mt-8">
              <span>GPA 3.73 · TOEFL ITP 607 · {projects.length} projects</span>
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="order-first relative h-[40vh] min-h-[280px] w-full overflow-hidden bg-[#0b0a09] lg:order-last lg:col-span-5 lg:h-full lg:min-h-0">
            <Curtain delay={0.08} className="h-full w-full">
              <div className="relative h-full w-full">
                <Image
                  src="/images/photography/concert/concert-06.webp"
                  alt="Concert silhouette at The 6th Manoover in Semarang by Damar Tyaga Wistara"
                  fill
                  priority
                  unoptimized
                  sizes="(min-width:1024px) 42vw, 100vw"
                  className="object-cover object-[50%_35%] lg:object-center"
                />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />
                <span aria-hidden="true" className="rise rise-3 pointer-events-none absolute inset-4 sm:inset-6">
                  <span className="absolute left-0 top-0 h-3.5 w-3.5 border-l border-t border-white/75" />
                  <span className="absolute right-0 top-0 h-3.5 w-3.5 border-r border-t border-white/75" />
                  <span className="absolute bottom-0 left-0 h-3.5 w-3.5 border-b border-l border-white/75" />
                  <span className="absolute bottom-0 right-0 h-3.5 w-3.5 border-b border-r border-white/75" />
                </span>
                <p className="rise rise-4 pointer-events-none absolute bottom-6 left-7 right-7 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 sm:bottom-8 sm:left-9 sm:right-9 sm:tracking-[0.18em]">
                  <span className="shrink-0 whitespace-nowrap">FRAME 01</span>
                  <span className="truncate text-right">The 6th Manoover · Semarang (2025)</span>
                </p>
              </div>
            </Curtain>
          </div>
        </div>
      </section>
      <section className="relative border-b border-white/10 bg-[#0b0a09] py-16 text-[#ede8df] md:py-24"><Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-white/60">
              <span aria-hidden="true" className="h-px w-5 bg-[#e5372e]" />
              Photography
            </p>
            <h2 className="font-serif text-4xl leading-tight text-[#ede8df] md:text-5xl">Through the Lens.</h2>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/50">01 / LENS · {photos.length} frames</p>
        </div>
        <HomeFilmstrip photos={pick} />
        <Link href="/photography" className="group mt-8 inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-[#e5372e]">Explore Photography <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
      </Container></section>
      <section className="py-14 md:py-20"><Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line/60 pb-6 md:mb-14">
          <SectionHeading eyebrow="Selected work" title="Featured Works" className="!mb-0" />
          <p className="text-xs uppercase tracking-[0.16em] text-muted">02 / WORKS</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {featured.map((p, i) => <Reveal key={p.id} delay={(i % 2) * 0.08} className="h-full"><ProjectCard p={p} index={i} /></Reveal>)}
        </div>
        <Link href="/projects" className="group mt-12 inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">All projects <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
      </Container></section>
      <Container><GuitarString /></Container>
      <section className="py-12 md:py-16"><Container>
        <div className="mb-8 flex items-center justify-between border-b border-line/60 pb-3 text-xs uppercase tracking-[0.16em] text-muted">
          <span>Two disciplines</span>
          <span>03 / DISCIPLINES</span>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <Link href="/projects" className="group relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-sm border border-line/80 bg-bg2/80 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/70">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(var(--fg)/0.09)_1px,transparent_1px)] [background-size:18px_18px] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-muted">~/projects · next.js · kotlin · fastapi</p>
              <div className="relative mt-10">
                <h3 className="flex items-center justify-between gap-4 font-serif text-3xl transition-colors group-hover:text-accent">
                  01 — Technology
                  <ArrowRight size={20} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </h3>
                <p className="mt-3 max-w-md text-muted">CampusBest, BacaKita, and a few small tools I built because I needed them.</p>
              </div>
            </Link>
          </Reveal>
          <Reveal delay={0.08}>
            <Link href="/photography" className="group relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-sm border border-line/80 bg-[#0b0a09] p-7 text-[#ede8df] transition-all duration-300 hover:-translate-y-1 hover:border-accent/70">
              <Image
                src="/images/photography/event/event-05.webp"
                alt=""
                fill
                unoptimized
                sizes="(min-width:768px) 50vw, 100vw"
                className="pointer-events-none object-cover object-center opacity-30 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-45"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/30" />
              <p className="relative font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">archive · {photos.length} frames · lightroom</p>
              <div className="relative mt-10">
                <h3 className="flex items-center justify-between gap-4 font-serif text-3xl text-[#ede8df] transition-colors group-hover:text-[#e5372e]">
                  02 — Photography
                  <ArrowRight size={20} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </h3>
                <p className="mt-3 max-w-md text-white/75">Concerts, events, cars, and sunsets, edited in Lightroom and CapCut.</p>
              </div>
            </Link>
          </Reveal>
        </div>
      </Container></section>
      <section className="pt-12 md:pt-16"><Container>
        <div className="relative overflow-hidden rounded-sm border border-line/80 bg-bg2/65">
          <div className="flex items-center justify-between gap-2 border-b border-dashed border-line/80 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:px-6 sm:text-[11px] sm:tracking-[0.2em] md:px-10">
            <span className="whitespace-nowrap">ADMIT ONE · Nº 024</span>
            <span className="whitespace-nowrap">{profile.location}</span>
          </div>
          <div className="relative px-6 py-14 text-center md:px-12 md:py-20">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse 65% 70% at 50% 0%, rgb(var(--accent) / 0.14) 0%, transparent 72%)" }} />
            <h2 className="font-serif text-4xl md:text-6xl">Got a show to shoot or a site to build?</h2>
            <p className="mx-auto mt-4 max-w-md text-muted">Open to internships, web &amp; UI/UX collaborations, or event photography.</p>
            <div className="mt-8"><Button href="/contact">Get in Touch</Button></div>
          </div>
        </div>
      </Container></section>
    </>
  );
}
