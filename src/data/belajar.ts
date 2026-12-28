// Permainan Pola untuk TK sampai SD kelas 3. Soal ketiga berasal dari gambar desain, sisanya contoh.
export type Bentuk = "lingkaran" | "segitiga" | "persegi";
export const polaSoal: { deret: Bentuk[]; jawab: Bentuk; pilihan: Bentuk[] }[] = [
  { deret: ["persegi", "lingkaran", "persegi", "lingkaran"], jawab: "persegi", pilihan: ["lingkaran", "persegi", "segitiga"] },
  { deret: ["segitiga", "segitiga", "persegi", "segitiga"], jawab: "segitiga", pilihan: ["persegi", "lingkaran", "segitiga"] },
  { deret: ["lingkaran", "segitiga", "lingkaran", "segitiga"], jawab: "lingkaran", pilihan: ["segitiga", "lingkaran", "persegi"] },
  { deret: ["persegi", "segitiga", "lingkaran", "persegi"], jawab: "segitiga", pilihan: ["segitiga", "persegi", "lingkaran"] },
  { deret: ["lingkaran", "persegi", "persegi", "lingkaran"], jawab: "persegi", pilihan: ["lingkaran", "segitiga", "persegi"] },
];
/** Posisi dalam kanvas 1440 x 900, sama dengan desain. */
export const perhentian = [
  { nama: "Berhitung", ikon: "tk-berhitung", x: 199, y: 722, bintang: 3 },
  { nama: "Bentuk", ikon: "tk-bentuk", x: 429, y: 542, bintang: 2 },
  { nama: "Pola", ikon: "tk-pola", x: 700, y: 602, main: true },
  { nama: "Membandingkan", ikon: "tk-membandingkan", x: 959, y: 432, terkunci: true },
  { nama: "Mengukur", ikon: "tk-mengukur", x: 1159, y: 303, terkunci: true },
];
