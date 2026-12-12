import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import { interests, tools } from "@/data/profile";
export const metadata: Metadata = { title: "About — Damar Tyaga Wistara" };
export default function Page() {
  return (
    <Container className="pt-16 md:pt-24">
      <h1 className="font-serif text-5xl md:text-7xl">Hi, I&apos;m Damar.</h1>
      <div className="mt-8 max-w-2xl space-y-4 leading-relaxed text-muted">
        <p>Saya merupakan mahasiswa Teknik Informatika yang senang mengeksplorasi teknologi, membangun aplikasi, dan memahami bagaimana sebuah desain dapat memberikan pengalaman yang baik kepada pengguna.</p>
        <p>Di luar aktivitas pengembangan aplikasi, saya juga menikmati fotografi dan dokumentasi visual sebagai cara untuk mengabadikan momen dan menyampaikan cerita.</p>
      </div>
      <h2 className="mb-8 mt-24 font-serif text-3xl">Two Sides of Me</h2>
      <div className="grid gap-10 md:grid-cols-2">
        {Object.entries(interests).map(([k, v], i) => (
          <section key={k} className="border-t border-line pt-6"><p className="text-xs tracking-widest text-muted">0{i + 1}</p><h3 className="font-serif text-3xl">{k}</h3>
            <ul className="mt-4 space-y-2 text-muted">{v.map((x) => <li key={x}>{x}</li>)}</ul></section>))}
      </div>
      <h2 className="mb-8 mt-24 font-serif text-3xl">Tools & Technologies</h2>
      <div className="grid gap-10 md:grid-cols-2">
        {Object.entries(tools).map(([k, v]) => (
          <section key={k}><h3 className="mb-3 text-xs uppercase tracking-widest text-muted">{k}</h3>
            <ul className="flex flex-wrap gap-2">{v.map((x) => <li key={x} className="rounded-full border border-line px-3 py-1 text-sm">{x}</li>)}</ul></section>))}
      </div>
    </Container>
  );
}
