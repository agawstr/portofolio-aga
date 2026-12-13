import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading, Button } from "@/components/ui/Primitives";
import Reveal from "@/components/ui/Reveal";
import Curtain from "@/components/ui/Curtain";
import HeroGlow from "@/components/ui/HeroGlow";
import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { photos } from "@/data/photography";
import { profile } from "@/data/profile";
export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const pool = photos.filter((p) => p.featured);
  const pick = (pool.length ? pool : photos).slice(0, 5);
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-12 md:pb-24 md:pt-20 lg:pt-28">
        <HeroGlow />
        <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="rise mb-6 inline-flex max-w-full items-center gap-2.5 rounded-full border border-line/80 bg-bg/60 px-3.5 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <p className="text-[10px] font-medium leading-snug tracking-[0.14em] text-muted sm:text-[11px] sm:tracking-[0.16em]">{profile.label}</p>
            </div>
            <h1 className="font-serif text-4xl leading-[1.1] sm:text-6xl lg:text-7xl xl:text-8xl">
              {["Building", "digital", "experiences."].map((w, i) => (
                <span key={w} className="mr-[0.26em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <span className="word-rise" style={{ animationDelay: `${i * 55}ms` }}>{w}</span>
                </span>
              ))}
              <br />
              <span className="text-muted">
                <span className="mr-[0.26em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                  <span className="word-rise" style={{ animationDelay: "180ms" }}>Capturing</span>
                </span>
                <span className="relative inline-block">
                  {["real", "moments."].map((w, i) => (
                    <span key={w} className={i === 0 ? "mr-[0.26em] -mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom" : "-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom"}>
                      <span className="word-rise text-gradient italic" style={{ animationDelay: `${235 + i * 55}ms` }}>{w}</span>
                    </span>
                  ))}
                  <svg aria-hidden="true" viewBox="0 0 300 12" preserveAspectRatio="none" className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-accent">
                    <path d="M 2 8 Q 150 1 298 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="draw-line" />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="rise rise-3 mt-6 max-w-xl leading-relaxed text-muted md:mt-8">{profile.intro}</p>
            <div className="rise rise-4 mt-8 flex flex-wrap gap-3 md:mt-10">
              <Button href="/photography">View Photography</Button><Button href="/projects" variant="ghost">Explore My Projects</Button>
            </div>
          </div>
          <div className="rise rise-2 mx-auto w-full max-w-sm lg:col-span-4 lg:max-w-none">
            <div className="relative rounded-t-[180px] rounded-b-xl border border-line/80 bg-bg2/70 p-3 shadow-[0_24px_60px_-32px_rgb(0_0_0/0.45)]">
              <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 font-mono text-xs text-accent/60">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 font-mono text-xs text-accent/60">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs text-accent/60">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs text-accent/60">+</span>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[170px] rounded-b-lg bg-bg2">
                {profile.portrait ? <Image src={profile.portrait} alt={profile.name} fill priority sizes="(min-width:1024px) 33vw, 384px" className="object-cover [@media(hover:hover)]:grayscale [@media(hover:hover)]:transition-[filter] [@media(hover:hover)]:duration-500 [@media(hover:hover)]:hover:grayscale-0" />
                  : <div className="grid h-full place-items-center p-6 text-center text-xs tracking-widest text-muted">PORTRAIT PLACEHOLDER<br />set profile.portrait</div>}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-dashed border-line/80 px-1 pt-2.5 text-[10px] uppercase tracking-[0.16em] text-muted">
                <span>{profile.location}</span>
                <span>FILKOM UB</span>
              </div>
            </div>
          </div>
        </Container>
        <Container className="mt-14 md:mt-20">
          <div className="grid grid-cols-2 border-y border-line/70 text-[11px] uppercase tracking-[0.16em] text-muted md:grid-cols-4">
            <div className="border-b border-r border-dashed border-line/70 px-3 py-3.5 md:border-b-0">Informatics · FILKOM UB</div>
            <div className="border-b border-dashed border-line/70 px-3 py-3.5 md:border-b-0 md:border-r">Web &amp; UI/UX Design</div>
            <div className="border-r border-dashed border-line/70 px-3 py-3.5">Photography · {photos.length} Frames</div>
            <div className="px-3 py-3.5">{profile.location}</div>
          </div>
        </Container>
      </section>
      <section className="relative border-y border-white/10 bg-[#0d0e14] py-16 text-[#eeeff5] md:py-24"><Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 md:mb-14">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/60">
              <span aria-hidden="true" className="h-px w-5 bg-[#9ea2f2]" />
              Photography
            </p>
            <h2 className="font-serif text-4xl leading-tight text-[#eeeff5] md:text-5xl">Through the lens</h2>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-white/50">01 / LENS · 7 categories · {photos.length} frames</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {pick.map((p, i) => (
            <Curtain key={p.id} delay={i * 0.06} className={i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" + (pick.length > 1 ? " md:aspect-auto" : "") : "aspect-[4/3]"}>
              <Link href="/photography" aria-label={`Open photography gallery — ${p.title}`} className="group relative block h-full w-full overflow-hidden rounded-md bg-white/5 ring-1 ring-inset ring-white/10">
                <Image src={p.src} alt={p.alt} fill unoptimized={p.src.endsWith(".svg")} sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
                  className={`object-cover transition-transform duration-700 group-hover:scale-[1.04] ${p.category === "portrait" ? "object-[50%_20%]" : "object-center"}`} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/80" />
                  <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/80" />
                  <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/80" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/80" />
                  <span className="absolute left-2 top-1.5 text-[10px] tracking-[0.18em] text-white/80">#{String(i + 1).padStart(2, "0")}</span>
                </span>
              </Link>
            </Curtain>
          ))}
        </div>
        <Link href="/photography" className="group mt-8 inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-[#9ea2f2]">Explore Photography <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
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
      <section className="py-12 md:py-16"><Container>
        <div className="mb-8 flex items-center justify-between border-b border-line/60 pb-3 text-xs uppercase tracking-[0.16em] text-muted">
          <span>Two disciplines</span>
          <span>03 / DISCIPLINES</span>
        </div>
        <div className="grid gap-10 md:grid-cols-2">
          {[["01 — Technology", "/projects", "Building web and mobile applications, and thinking about how design shapes the experience of using them."], ["02 — Photography", "/photography", "Capturing events, concerts, landscapes, and candid moments — then shaping them in Lightroom and CapCut."]].map(([t, href, d]) => (
            <Reveal key={t}><Link href={href} className="group -mx-4 block h-full rounded-lg border-t border-line px-4 pb-6 pt-6 transition-all duration-300 hover:border-accent/70 hover:bg-bg2/45 hover:shadow-[0_18px_40px_-28px_rgb(var(--accent)/0.35)]"><h3 className="flex items-center justify-between gap-4 font-serif text-3xl transition-colors group-hover:text-accent">{t}<ArrowRight size={20} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" /></h3><p className="mt-3 max-w-md text-muted">{d}</p></Link></Reveal>))}
        </div>
      </Container></section>
      <section className="pt-12 md:pt-16"><Container>
        <div className="relative overflow-hidden rounded-2xl border border-line/70 bg-bg2/35 px-6 py-14 text-center md:px-12 md:py-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ background: "radial-gradient(ellipse 65% 70% at 50% 0%, rgb(var(--accent) / 0.14) 0%, transparent 72%)" }} />
          <h2 className="font-serif text-4xl md:text-6xl">Have something in mind?</h2>
          <p className="mx-auto mt-4 max-w-md text-muted">Let&apos;s connect, collaborate, or simply share ideas.</p>
          <div className="mt-8"><Button href="/contact">Get in Touch</Button></div>
        </div>
      </Container></section>
    </>
  );
}
