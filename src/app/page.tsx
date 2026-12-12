import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading, Button } from "@/components/ui/Primitives";
import Reveal from "@/components/ui/Reveal";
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
      <section className="pb-24 pt-16 md:pt-28">
        <Container className="grid items-end gap-12 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="rise mb-6 text-xs tracking-[0.18em] text-muted">{profile.label}</p>
            <h1 className="rise rise-2 font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl">Building digital experiences.<br /><span className="text-muted">Capturing real moments.</span></h1>
            <p className="rise rise-3 mt-8 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
            <div className="rise rise-4 mt-10 flex flex-wrap gap-3">
              <Button href="/photography">View Photography</Button><Button href="/projects" variant="ghost">Explore My Projects</Button>
            </div>
          </div>
          <div className="rise rise-2 md:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bg2">
              {profile.portrait ? <Image src={profile.portrait} alt={profile.name} fill priority sizes="(min-width:768px) 33vw, 100vw" className="object-cover [@media(hover:hover)]:grayscale [@media(hover:hover)]:transition-[filter] [@media(hover:hover)]:duration-500 [@media(hover:hover)]:hover:grayscale-0" />
                : <div className="grid h-full place-items-center p-6 text-center text-xs tracking-widest text-muted">PORTRAIT PLACEHOLDER<br />set profile.portrait</div>}
            </div>
          </div>
        </Container>
      </section>
      <section className="py-20"><Container>
        <SectionHeading eyebrow="Photography" title="Through the lens" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {pick.map((p, i) => (
            <Link key={p.id} href="/photography" aria-label={`Open photography gallery — ${p.title}`}
              className={`group relative block overflow-hidden rounded-sm bg-bg2 ${i === 0 ? "col-span-2 row-span-2 aspect-[4/3]" + (pick.length > 1 ? " md:aspect-auto" : "") : "aspect-[4/3]"}`}>
              <Image src={p.src} alt={p.alt} fill unoptimized={p.src.endsWith(".svg")} sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            </Link>
          ))}
        </div>
        <Link href="/photography" className="group mt-8 inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">Explore Photography <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
      </Container></section>
      <section className="py-20"><Container>
        <SectionHeading eyebrow="Selected work" title="Featured Works" />
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">
          {featured.map((p, i) => <Reveal key={p.id} delay={(i % 2) * 0.08} className={i === 0 ? "md:col-span-2" : ""}><ProjectCard p={p} large={i === 0} /></Reveal>)}
        </div>
        <Link href="/projects" className="group mt-12 inline-flex items-center gap-2 text-sm transition-colors hover:text-accent">All projects <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" /></Link>
      </Container></section>
      <section className="py-12 md:py-16"><Container className="grid gap-10 md:grid-cols-2">
        {[["01 — Technology", "/projects", "Building web and mobile applications, and thinking about how design shapes the experience of using them."], ["02 — Photography", "/photography", "Capturing events, concerts, landscapes, and candid moments — then shaping them in Lightroom and CapCut."]].map(([t, href, d]) => (
          <Reveal key={t}><Link href={href} className="group block h-full border-t border-line pt-6 transition-colors hover:border-accent"><h3 className="flex items-center justify-between gap-4 font-serif text-3xl transition-colors group-hover:text-accent">{t}<ArrowRight size={20} aria-hidden className="shrink-0 transition-transform duration-300 group-hover:translate-x-1" /></h3><p className="mt-3 max-w-md text-muted">{d}</p></Link></Reveal>))}
      </Container></section>
      <section className="pt-12 md:pt-16"><Container className="text-center">
        <h2 className="font-serif text-4xl md:text-6xl">Have something in mind?</h2>
        <p className="mt-4 text-muted">Let&apos;s connect, collaborate, or simply share ideas.</p>
        <div className="mt-8"><Button href="/contact">Get in Touch</Button></div>
      </Container></section>
    </>
  );
}
