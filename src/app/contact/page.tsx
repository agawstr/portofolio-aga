import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import ContactForm from "@/components/ui/ContactForm";
import CopyEmail from "@/components/ui/CopyEmail";
import { profile } from "@/data/profile";
export const metadata: Metadata = { title: "Contact — Damar Tyaga Wistara", description: "Whether it's about technology, creative projects, photography, or just exchanging ideas, feel free to reach out." };
export default function Page() {
  const links = [["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Instagram", profile.instagram], ["Download CV", profile.cv]].filter(([, h]) => h);
  return (
    <Container className="grid gap-16 pt-16 md:grid-cols-2 md:pt-24">
      <div>
        <h1 className="font-serif text-5xl md:text-7xl">Let&apos;s Connect.</h1>
        <p className="mt-6 max-w-md text-muted">Whether it&apos;s about technology, creative projects, photography, or just exchanging ideas, feel free to reach out.</p>
        <CopyEmail email={profile.email} />
        <ul className="mt-8 space-y-3">
          {links.map(([l, h]) => <li key={l}><a href={h} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-accent">{l} ↗</a></li>)}
        </ul>
      </div>
      <ContactForm />
    </Container>
  );
}
