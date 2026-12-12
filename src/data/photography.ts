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

const foto = (category: PhotoCategory, file: string, width: number, height: number, featured = false): Photo => ({
  id: `${category}-${file}`,
  category,
  src: `/images/photography/${category}/${file}`,
  width,
  height,
  featured,
  title: `${category} photography`,
  alt: `${category} photo by Damar Tyaga Wistara`,
});

export const photos: Photo[] = [
  ph("event-001", "event", 1, 1600, 1067), ph("event-002", "event", 2, 1067, 1600),
  ph("concert-001", "concert", 1, 1600, 1067), ph("landscape-001", "landscape", 1, 1600, 1000),
  foto("automotive", "IMG_1379.jpg", 1600, 2400),
  foto("automotive", "IMG_1311-2.jpg", 1600, 2400, true),
  foto("automotive", "IMG_1363.jpg", 1600, 2400),
  foto("automotive", "IMG_1369.jpg", 1600, 2400),
  foto("automotive", "IMG_1401.jpg", 1600, 2400),
  ph("candid-001", "candid", 1, 1600, 1067), ph("candid-002", "candid", 2, 1200, 1500),
  ph("street-001", "street", 1, 1067, 1600), ph("street-002", "street", 2, 1600, 1067),
  ph("portrait-001", "portrait", 1, 1067, 1600), ph("portrait-002", "portrait", 2, 1500, 1200),
];
