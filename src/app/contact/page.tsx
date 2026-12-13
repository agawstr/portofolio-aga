import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import ContactForm from "@/components/ui/ContactForm";
import CopyEmail from "@/components/ui/CopyEmail";
import { profile } from "@/data/profile";
export const metadata: Metadata = { title: "Contact — Damar Tyaga Wistara", description: "Whether it's about technology, creative projects, photography, or just exchanging ideas, feel free to reach out." };
export default function Page() {
  const links = [["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Instagram", profile.instagram]].filter(([, h]) => h);
  return (
    <Container className="grid gap-12 pt-16 lg:grid-cols-2 lg:gap-16 md:pt-24">
      <div>
        <h1 className="font-serif text-5xl md:text-7xl">Let&apos;s Connect.</h1>
        <p className="mt-6 max-w-md text-muted">Whether it&apos;s about technology, creative projects, photography, or just exchanging ideas, feel free to reach out.</p>
        <CopyEmail email={profile.email} />
        <ul className="mt-8 space-y-3">
          {links.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">{l} ↗</a></li>)}
        </ul>
      </div>
      <div className="relative rounded-sm border border-line/80 bg-bg2/65 p-6 md:p-8">
        <span aria-hidden="true" className="pointer-events-none absolute -left-2 -top-2 font-mono text-xs text-accent/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-2 font-mono text-xs text-accent/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono text-xs text-accent/60">+</span>
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono text-xs text-accent/60">+</span>
        <ContactForm />
      </div>
    </Container>
  );
}
