import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import ProjectGrid from "@/components/projects/ProjectGrid";
export const metadata: Metadata = { title: "Projects — Damar Tyaga Wistara", description: "Web apps, mobile features, and ML pipelines I built to solve real problems." };
export default function Page() {
  return <Container className="pt-16 md:pt-24"><h1 className="font-serif text-5xl md:text-7xl">Projects</h1><p className="mb-12 mt-4 max-w-xl text-muted">Web apps, mobile features, and ML pipelines I built to solve real problems.</p><ProjectGrid /></Container>;
}
