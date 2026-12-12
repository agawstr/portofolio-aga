import type { Photo } from "@/types";
// Tambah foto: taruh file di public/images/photography/<kategori>/ lalu tambah satu entri di bawah.
// width/height opsional (default 3:2) — isi agar rasio portrait/landscape tepat.
// Hapus entri ber-placeholder:true setelah foto asli ada.
const ph = (id: string, category: Photo["category"], n: number, width: number, height: number): Photo => ({
  id, category, src: `/images/photography/${category}/${category}-00${n}.svg`, width, height, placeholder: true,
  alt: `Placeholder image for ${category} category`, title: `Placeholder ${category} ${n}`, caption: "PLACEHOLDER — bukan karya asli. Ganti dengan foto Anda.",
});
export const photos: Photo[] = [
  ph("event-001", "event", 1, 1600, 1067), ph("event-002", "event", 2, 1067, 1600),
  ph("street-001", "street", 1, 1067, 1600), ph("street-002", "street", 2, 1600, 1067),
  ph("candid-001", "candid", 1, 1600, 1067), ph("candid-002", "candid", 2, 1200, 1500),
  ph("portrait-001", "portrait", 1, 1067, 1600), ph("portrait-002", "portrait", 2, 1500, 1200),
];
