import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import ContactForm from "@/components/ui/ContactForm";
import { profile } from "@/data/profile";
export const metadata: Metadata = { title: "Contact — Damar Tyaga Wistara" };
export default function Page() {
  const links = [["GitHub", profile.github], ["Email", profile.email ? `mailto:${profile.email}` : ""], ["LinkedIn", profile.linkedin], ["Instagram", profile.instagram]];
  return (
    <Container className="grid gap-16 pt-16 md:grid-cols-2 md:pt-24">
      <div>
        <h1 className="font-serif text-5xl md:text-7xl">Let&apos;s Connect.</h1>
        <p className="mt-6 max-w-md text-muted">Whether it&apos;s about technology, creative projects, photography, or just exchanging ideas, feel free to reach out.</p>
        <ul className="mt-10 space-y-3">
          {links.map(([l, h]) => <li key={l}>{h ? <a href={h} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{l} ↗</a> : <span className="text-muted">{l} — belum diatur (src/data/profile.ts)</span>}</li>)}
        </ul>
      </div>
      <ContactForm />
    </Container>
  );
}
