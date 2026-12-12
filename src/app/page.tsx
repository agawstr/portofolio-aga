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
  const pick = (photos.filter((p) => p.featured).length ? photos.filter((p) => p.featured) : photos).slice(0, 5);
  return (
    <>
      <section className="pb-24 pt-16 md:pt-28">
        <Container className="grid items-end gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-8">
            <p className="mb-6 text-xs tracking-[0.18em] text-muted">{profile.label}</p>
            <h1 className="font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl">Building digital experiences.<br /><span className="text-muted">Capturing real moments.</span></h1>
            <p className="mt-8 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/projects">Explore My Projects</Button><Button href="/photography" variant="ghost">View Photography</Button>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="md:col-span-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-bg2">
              {profile.portrait ? <Image src={profile.portrait} alt={profile.name} fill priority sizes="30vw" className="object-cover" />
                : <div className="grid h-full place-items-center p-6 text-center text-xs tracking-widest text-muted">PORTRAIT PLACEHOLDER<br />set profile.portrait</div>}
            </div>
          </Reveal>
        </Container>
      </section>
      <section className="py-20"><Container>
        <SectionHeading eyebrow="Selected work" title="Featured Works" />
        <div className="grid gap-x-10 gap-y-16 md:grid-cols-2">{featured.map((p, i) => <Reveal key={p.id} delay={(i % 2) * 0.08}><ProjectCard p={p} /></Reveal>)}</div>
      </Container></section>
      <section className="py-20"><Container>
        <SectionHeading eyebrow="Photography" title="Through the lens" />
        <div className="columns-2 gap-4 md:columns-3 [&>*]:mb-4">
          {pick.map((p) => <div key={p.id} className="overflow-hidden rounded-sm bg-bg2 [break-inside:avoid]">
            <Image src={p.src} alt={p.alt} width={p.width ?? 1600} height={p.height ?? 1067} unoptimized={p.src.endsWith(".svg")} sizes="(min-width:768px) 33vw, 50vw" className="h-auto w-full" /></div>)}
        </div>
        <Link href="/photography" className="mt-8 inline-flex items-center gap-2 text-sm hover:text-accent">Explore Photography <ArrowRight size={16} /></Link>
      </Container></section>
      <section className="py-20"><Container className="grid gap-10 md:grid-cols-2">
        {[["01 — Technology", "Building web and mobile applications, and thinking about how design shapes the experience of using them."], ["02 — Photography", "Capturing events, streets, and candid moments — then shaping them in Lightroom and CapCut."]].map(([t, d]) => (
          <Reveal key={t}><div className="border-t border-line pt-6"><h3 className="font-serif text-3xl">{t}</h3><p className="mt-3 max-w-md text-muted">{d}</p></div></Reveal>))}
      </Container></section>
      <section className="py-24"><Container className="text-center">
        <h2 className="font-serif text-4xl md:text-6xl">Have something in mind?</h2>
        <p className="mt-4 text-muted">Let&apos;s connect, collaborate, or simply share ideas.</p>
        <div className="mt-8"><Button href="/contact">Get in Touch</Button></div>
      </Container></section>
    </>
  );
}
