import type { Metadata } from "next";
import Image from "next/image";
import { Button, Container } from "@/components/ui/Primitives";
import ExperienceList from "@/components/about/ExperienceList";
import { education, experience, interests, languages, profile, tools } from "@/data/profile";
export const metadata: Metadata = { title: "About — Damar Tyaga Wistara" };
const H2 = ({ num, children }: { num: string; children: React.ReactNode }) => (
  <div className="mb-8 mt-24 flex items-baseline gap-4 border-b border-line/60 pb-4">
    <span className="text-xs font-medium tracking-[0.18em] text-accent">{num}</span>
    <h2 className="font-serif text-3xl md:text-4xl">{children}</h2>
  </div>
);
export default function Page() {
  return (
    <Container className="pt-16 md:pt-24">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="font-serif text-5xl md:text-7xl">Hi, I&apos;m Damar.</h1>
          <p className="mt-4 text-sm text-muted">{profile.location}</p>
          <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted">
            <p>I&apos;m Damar Tyaga Wistara, but you can call me Aga — an Informatics Engineering student who enjoys exploring technology, building applications, and understanding how design can give users a good experience.</p>
            <p>Outside of application development, I also enjoy photography and visual documentation as a way to capture moments and tell stories.</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact">Get in Touch</Button>
          </div>
        </div>
        {profile.portrait && (
          <div className="mx-auto w-full max-w-[280px] lg:col-span-4 lg:col-start-9 lg:max-w-none">
            <div className="relative rounded-t-[160px] rounded-b-xl border border-line/80 bg-bg2/70 p-2.5">
              <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 font-mono text-xs text-accent/60">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 font-mono text-xs text-accent/60">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs text-accent/60">+</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs text-accent/60">+</span>
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[150px] rounded-b-lg bg-bg2">
                <Image src={profile.portrait} alt={profile.name} fill sizes="(min-width:1024px) 320px, 280px" className="object-cover [@media(hover:hover)]:grayscale [@media(hover:hover)]:transition-[filter] [@media(hover:hover)]:duration-500 [@media(hover:hover)]:hover:grayscale-0" />
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-dashed border-line/80 px-1 pt-2 text-[10px] uppercase tracking-[0.16em] text-muted">
                <span>{profile.location}</span>
                <span>FILKOM UB</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <H2 num="01">Two Sides of Me</H2>
      <div className="grid gap-10 md:grid-cols-2">
        {Object.entries(interests).map(([k, v], i) => (
          <section key={k} className="rounded-lg border border-line/60 bg-bg2/20 p-6"><p className="text-xs tracking-widest text-accent">0{i + 1}</p><h3 className="mt-1 font-serif text-3xl">{k}</h3>
            <ul className="mt-4 space-y-2 text-muted">{v.map((x) => <li key={x}>{x}</li>)}</ul></section>))}
      </div>
      <H2 num="02">Education</H2>
      <ol className="space-y-8">
        {education.map((e) => (
          <li key={e.school} className="grid gap-2 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
            <p className="text-sm text-muted">{e.period}</p>
            <div><h3 className="text-lg">{e.school}</h3>{e.detail && <p className="text-muted">{e.detail}</p>}
              {e.notes.map((n) => <p key={n} className="mt-1 text-sm text-muted">{n}</p>)}</div>
          </li>))}
      </ol>
      <H2 num="03">Documentation & Organizations</H2>
      <ExperienceList items={experience} />
      <H2 num="04">Tools & Technologies</H2>
      <div className="grid gap-6 md:grid-cols-2">
        {Object.entries(tools).map(([k, v]) => (
          <section key={k} className="rounded-lg border border-line/60 bg-bg2/20 p-6"><h3 className="mb-4 text-xs uppercase tracking-widest text-muted">{k}</h3>
            <ul className="flex flex-wrap gap-2">{v.map((x) => <li key={x} className="rounded-full border border-line px-3 py-1 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent">{x}</li>)}</ul></section>))}
      </div>
      <H2 num="05">Languages</H2>
      <ul className="space-y-2 text-muted">{languages.map((l) => <li key={l}>{l}</li>)}</ul>
    </Container>
  );
}
