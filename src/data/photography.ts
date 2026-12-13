import type { Photo, PhotoCategory } from "@/types";
// Urutan tombol filter di galeri. Kategori tanpa foto otomatis disembunyikan.
// Kategori baru: tambahkan di sini DAN di tipe PhotoCategory (src/types/index.ts),
// lalu buat folder public/images/photography/<kategori>/.
export const photoCategories: PhotoCategory[] = ["event", "concert", "landscape", "automotive", "candid", "street", "portrait"];
// Tambah foto: taruh file di public/images/photography/<kategori>/ lalu tambah satu entri di bawah.
// width/height opsional (default 3:2) — isi agar rasio portrait/landscape tepat.
// Hapus entri ber-placeholder:true setelah foto asli ada.
const ph = (id: string, category: PhotoCategory, n: number, width: number, height: number): Photo => ({
  id, category, src: `/images/photography/${category}/${category}-00${n}.svg`, width, height, placeholder: true,
  alt: `Placeholder image for ${category} category`, title: `Placeholder ${category} ${n}`, caption: "PLACEHOLDER — not an original work.",
});

// label (opsional) = nama acara/pameran; dipakai untuk judul dan alt agar spesifik.
const foto = (category: PhotoCategory, file: string, width: number, height: number, featured = false, label?: string): Photo => ({
  id: `${category}-${file}`,
  category,
  src: `/images/photography/${category}/${file}`,
  width,
  height,
  featured,
  title: label ?? `${category} photography`,
  alt: label ? `${category} photo at ${label} by Damar Tyaga Wistara` : `${category} photo by Damar Tyaga Wistara`,
});

export const photos: Photo[] = [
  foto("concert", "concert-06.webp", 1333, 2000, true),
  foto("concert", "concert-01.webp", 2000, 1333),
  foto("concert", "concert-02.webp", 1333, 2000),
  foto("concert", "concert-03.webp", 1333, 2000),
  foto("concert", "concert-04.webp", 1333, 2000),
  foto("concert", "concert-05.webp", 2000, 1600),
  foto("landscape", "landscape-03.webp", 2000, 1333, true),
  foto("landscape", "landscape-02.webp", 2000, 1333),
  foto("landscape", "landscape-01.webp", 1333, 2000),
  foto("event", "event-01.webp", 1500, 2000, true),
  foto("event", "event-02.webp", 2000, 1842),
  foto("event", "event-03.webp", 2000, 1758),
  foto("event", "event-04.webp", 1333, 2000),
  foto("event", "event-05.webp", 2000, 1333),
  foto("event", "event-06.webp", 1333, 2000),
  foto("event", "event-07.webp", 2000, 1333),
  foto("automotive", "IMG_1379.webp", 1600, 2400, true, "GIIAS 2025"),
  foto("automotive", "IMG_1311-2.webp", 1600, 2400, false, "GIIAS 2025"),
  foto("automotive", "IMG_1363.webp", 1600, 2400, false, "GIIAS 2025"),
  foto("automotive", "IMG_1369.webp", 1600, 2400, false, "GIIAS 2025"),
  foto("automotive", "IMG_1401.webp", 1600, 2400, false, "GIIAS 2025"),
  foto("automotive", "automotive-06.webp", 1333, 2000),
  foto("candid", "candid-01.webp", 1500, 2000),
  foto("candid", "candid-02.webp", 2000, 1333),
  foto("candid", "candid-03.webp", 2000, 1333),
  foto("candid", "candid-04.webp", 2000, 1333),
  foto("candid", "candid-05.webp", 2000, 1333),
  foto("street", "street-01.webp", 1333, 2000, true),
  foto("portrait", "portrait-01.webp", 1176, 2000),
  foto("portrait", "portrait-02.webp", 1485, 2000),
  foto("portrait", "portrait-03.webp", 1500, 2000),
];
