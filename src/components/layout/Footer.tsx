import { profile } from "@/data/profile";
import { Container } from "@/components/ui/Primitives";
import LocalClock from "@/components/ui/LocalClock";
import { ArrowUp } from "lucide-react";
export default function Footer() {
  const links = [["GitHub", profile.github], ["LinkedIn", profile.linkedin], ["Instagram", profile.instagram], ["Email", profile.email ? `mailto:${profile.email}` : ""]].filter(([, h]) => h);
  return (
    <footer className="mt-24 overflow-hidden border-t border-line/80 bg-bg2/50 pt-14">
      <Container className="flex flex-col gap-8 pb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium tracking-[0.2em]">{profile.short}</p>
          <p className="mt-2 font-serif text-xl text-muted">{profile.tagline}</p>
          <p className="mt-6 text-xs text-muted">© {new Date().getFullYear()} {profile.name}<LocalClock /></p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {links.map(([l, h]) => {
            const isMail = h.startsWith("mailto:");
            return <a key={l} href={h} {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="text-muted transition-colors hover:text-accent">{l}</a>;
          })}
          <a href="#top" className="group inline-flex items-center gap-1 whitespace-nowrap text-muted transition-colors hover:text-accent">Back to top <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-1" /></a>
        </div>
      </Container>
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden border-t border-line/40 pt-2 text-center">
        <p className="translate-y-[18%] whitespace-nowrap font-serif text-[clamp(2.2rem,8.8vw,7.5rem)] leading-none tracking-[-0.03em] text-fg/[0.06]">{profile.short}</p>
      </div>
    </footer>
  );
}
