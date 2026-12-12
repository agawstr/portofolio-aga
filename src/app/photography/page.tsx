import type { Metadata } from "next";
import { Container } from "@/components/ui/Primitives";
import PhotoGallery from "@/components/photography/PhotoGallery";
import { photos } from "@/data/photography";
export const metadata: Metadata = { title: "Photography — Damar Tyaga Wistara", description: "Collecting moments, stories, and little details that deserve to be remembered." };
export default function Page() {
  return (
    <Container className="pt-16 md:pt-24">
      <h1 className="font-serif text-6xl md:text-8xl">Through My Lens.</h1>
      <p className="mt-4 max-w-xl text-muted">Collecting moments, stories, and little details that deserve to be remembered.</p>
      <p className="mb-12 mt-4 max-w-xl text-sm text-muted">Photography and visual documentation are how I slow down and notice — events, concerts, landscapes, automotive, and candid moments, edited with Adobe Lightroom and CapCut.</p>
      <PhotoGallery photos={photos} />
    </Container>
  );
}
