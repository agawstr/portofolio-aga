import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import { education, experience, interests, languages, profile, tools } from "@/data/profile";
export const metadata: Metadata = { title: "About — Damar Tyaga Wistara" };
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="mb-8 mt-24 font-serif text-3xl">{children}</h2>;
export default function Page() {
  return (
    <Container className="pt-16 md:pt-24">
      <h1 className="font-serif text-5xl md:text-7xl">Hi, I&apos;m Damar.</h1>
      <p className="mt-4 text-sm text-muted">{profile.location}</p>
      <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted">
        <p>Saya merupakan mahasiswa Teknik Informatika yang senang mengeksplorasi teknologi, membangun aplikasi, dan memahami bagaimana sebuah desain dapat memberikan pengalaman yang baik kepada pengguna.</p>
        <p>Di luar aktivitas pengembangan aplikasi, saya juga menikmati fotografi dan dokumentasi visual sebagai cara untuk mengabadikan momen dan menyampaikan cerita.</p>
      </div>
      <H2>Two Sides of Me</H2>
      <div className="grid gap-10 md:grid-cols-2">
        {Object.entries(interests).map(([k, v], i) => (
          <section key={k} className="border-t border-line pt-6"><p className="text-xs tracking-widest text-muted">0{i + 1}</p><h3 className="font-serif text-3xl">{k}</h3>
            <ul className="mt-4 space-y-2 text-muted">{v.map((x) => <li key={x}>{x}</li>)}</ul></section>))}
      </div>
      <H2>Education</H2>
      <ol className="space-y-8">
        {education.map((e) => (
          <li key={e.school} className="grid gap-2 border-t border-line pt-6 md:grid-cols-[200px_1fr]">
            <p className="text-sm text-muted">{e.period}</p>
            <div><h3 className="text-lg">{e.school}</h3>{e.detail && <p className="text-muted">{e.detail}</p>}
              {e.notes.map((n) => <p key={n} className="mt-1 text-sm text-muted">{n}</p>)}</div>
          </li>))}
      </ol>
      <H2>Documentation & Organizations</H2>
      <ol className="space-y-6">
        {experience.map((e) => (
          <li key={e.org} className="border-t border-line pt-6"><h3 className="text-lg">{e.role}</h3><p className="text-muted">{e.org}</p>
            {e.note && <p className="mt-1 max-w-2xl text-sm text-muted">{e.note}</p>}</li>))}
      </ol>
      <H2>Tools & Technologies</H2>
      <div className="grid gap-10 md:grid-cols-2">
        {Object.entries(tools).map(([k, v]) => (
          <section key={k}><h3 className="mb-3 text-xs uppercase tracking-widest text-muted">{k}</h3>
            <ul className="flex flex-wrap gap-2">{v.map((x) => <li key={x} className="rounded-full border border-line px-3 py-1 text-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent">{x}</li>)}</ul></section>))}
      </div>
      <H2>Languages</H2>
      <ul className="space-y-2 text-muted">{languages.map((l) => <li key={l}>{l}</li>)}</ul>
    </Container>
  );
}
