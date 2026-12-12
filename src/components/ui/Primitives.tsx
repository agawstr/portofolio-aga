import Link from "next/link";
import { cn } from "@/lib/utils";
export const Container = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("mx-auto w-full max-w-page px-6 md:px-10", className)}>{children}</div>
);
export const SectionHeading = ({ eyebrow, title, className }: { eyebrow?: string; title: string; className?: string }) => (
  <div className={cn("mb-10 md:mb-14", className)}>
    {eyebrow && <p className="mb-3 text-xs uppercase tracking-[0.18em] text-muted">{eyebrow}</p>}
    <h2 className="font-serif text-4xl leading-tight md:text-5xl">{title}</h2>
  </div>
);
export const Button = ({ href, children, variant = "solid" }: { href: string; children: React.ReactNode; variant?: "solid" | "ghost" }) => (
  <Link href={href} className={cn("inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
    variant === "solid" ? "bg-fg text-bg hover:bg-accent" : "border border-line hover:border-accent hover:text-accent")}>{children}</Link>
);
