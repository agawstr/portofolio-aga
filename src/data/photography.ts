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
  foto("automotive", "IMG_1379.jpg", 1600, 2400, true),
  foto("automotive", "IMG_1311-2.jpg", 1600, 2400, true),
  foto("automotive", "IMG_1363.jpg", 1600, 2400, true),
  foto("automotive", "IMG_1369.jpg", 1600, 2400, true),
  foto("automotive", "IMG_1401.jpg", 1600, 2400, true),
];
