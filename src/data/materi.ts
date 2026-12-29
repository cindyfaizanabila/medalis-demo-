import { Binary, Blocks, Box, Boxes, Calculator, ChartSpline, Circle, Clock, Combine, Dices, Divide, DraftingCompass, Equal, Grid2x2, Hash, Layers, ListOrdered, Network, Puzzle, Repeat, Ruler, Scale, Scaling, Shapes, Shuffle, Sigma, Triangle, Variable, type LucideIcon } from "lucide-react";

// Materi OSN Matematika. Tiga modul Kombinatorika pertama dari desain; nama modul lain hanya contoh.
export type Modul = { slug: string; judul: string; ikon: LucideIcon; persen: number };
export type Topik = {
  slug: string; nama: string; ikon: LucideIcon; warna: string; dibaca: number; total: number; latihan: number;
  modul: Modul[]; latihanAda?: boolean;
};

/** `jalan`: persen modul yang sedang dibaca, yaitu modul pertama yang belum selesai. */
const topik = (slug: string, nama: string, ikon: LucideIcon, warna: string, dibaca: number, jalan: number, latihan: number, modul: [string, LucideIcon][], latihanAda?: boolean): Topik => ({
  slug, nama, ikon, warna, dibaca, total: modul.length, latihan, latihanAda,
  modul: modul.map(([judul, ikon], i) => ({ slug: judul.toLowerCase().replaceAll(" ", "-"), judul, ikon, persen: i < dibaca ? 100 : i === dibaca ? jalan : 0 })),
});

export const materi: Topik[] = [
  topik("kombinatorika", "Kombinatorika", Blocks, "#8b6cf0", 0, 17, 12, [["Prinsip Pencacahan", Network], ["Permutasi dan Kombinasi", Shuffle], ["Prinsip Sarang Merpati", Grid2x2], ["Peluang Dasar", Dices], ["Inklusi dan Eksklusi", Combine], ["Pola dan Rekursi", Repeat]], true),
  topik("geometri", "Geometri", DraftingCompass, "#22a3b9", 2, 40, 13, [["Sudut dan Garis", Ruler], ["Segitiga", Triangle], ["Kesebangunan", Scaling], ["Lingkaran", Circle], ["Luas dan Keliling", Shapes], ["Bangun Ruang", Box]]),
  topik("teori-bilangan", "Teori Bilangan", Sigma, "#f07d68", 4, 25, 12, [["Keterbagian", Divide], ["Bilangan Prima", Hash], ["FPB dan KPK", Boxes], ["Aritmetika Modulo", Clock], ["Digit dan Basis", Binary], ["Persamaan Bilangan Bulat", Puzzle]]),
  topik("aljabar", "Aljabar", Variable, "#7cc243", 6, 0, 13, [["Bentuk Aljabar", Calculator], ["Persamaan Linear", Equal], ["Sistem Persamaan", Scale], ["Faktorisasi", Layers], ["Barisan dan Deret", ListOrdered], ["Fungsi", ChartSpline]]),
];

/** Warna modul, berulang sesuai urutan. */
export const warnaModul = ["#8b6cf0", "#7cc243", "#f5b417", "#c0935a", "#f07d68", "#22a3b9"];
export const semuaModul = materi.flatMap((t) => t.modul.map((m, i) => ({ ...m, nomor: i + 1, topik: t })));
