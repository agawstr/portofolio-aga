import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import PhotoGallery from "@/components/photography/PhotoGallery";
import { photos } from "@/data/photography";
export const metadata: Metadata = { title: "Photography — Damar Tyaga Wistara", description: "Selected frames from stages, cars, streets, and coastal sunsets — edited in Lightroom." };
export default function Page() {
  return (
    <Container className="pt-16 md:pt-24">
      <div className="mb-12 flex flex-col justify-between gap-6 border-b border-line/70 pb-8 md:flex-row md:items-end">
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">Archive · 07 Categories</p>
          <h1 className="font-serif text-5xl md:text-7xl">Through the Lens.</h1>
          <p className="mt-4 max-w-xl text-muted">Stages, automotive shows, trains, and coastal sunsets shot around Malang and Jakarta — graded in Adobe Lightroom.</p>
        </div>
        <div className="shrink-0 text-left md:text-right">
          <p className="font-serif text-5xl leading-none text-fg md:text-7xl">{String(photos.length).padStart(2, "0")}</p>
          <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-muted">Selected Frames</p>
        </div>
      </div>
      <PhotoGallery photos={photos} />
    </Container>
  );
}
