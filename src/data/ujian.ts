// Soal contoh Tryout OSN Matematika. Soal 1, 7, dan 12 berasal dari gambar desain;
// sisanya ditulis untuk contoh dan belum diperiksa guru.
export type SoalUjian = { topik: string; tanya: string; opsi: string[]; benar: number; bahas: string };

const A = "Aljabar", T = "Teori Bilangan", G = "Geometri", K = "Kombinatorika";
export const topikUjian = [A, T, G, K];

export const soalUjian: SoalUjian[] = [
  { topik: A, tanya: "Jika 3x + 7 = 22, berapa nilai 6x − 5?", opsi: ["20", "25", "30", "35"], benar: 1, bahas: "3x = 15, jadi x = 5. Maka 6 × 5 − 5 = 25." },
  { topik: A, tanya: "Jika a + b = 10 dan ab = 21, berapa nilai a² + b²?", opsi: ["42", "58", "79", "100"], benar: 1, bahas: "a² + b² = (a + b)² − 2ab = 100 − 42 = 58." },
  { topik: T, tanya: "Berapa sisa pembagian 2¹⁰ oleh 7?", opsi: ["1", "4", "2", "6"], benar: 2, bahas: "2¹⁰ = 1024 dan 7 × 146 = 1022, jadi sisanya 2." },
  { topik: A, tanya: "Jumlah tiga bilangan bulat berurutan adalah 48. Berapa bilangan terbesarnya?", opsi: ["16", "17", "18", "19"], benar: 1, bahas: "Bilangan tengahnya 48 dibagi 3 = 16. Ketiganya 15, 16, 17, jadi yang terbesar 17." },
  { topik: G, tanya: "Sebuah segitiga mempunyai sisi 6 cm, 8 cm, dan 10 cm. Berapa luasnya?", opsi: ["24 cm²", "30 cm²", "40 cm²", "48 cm²"], benar: 0, bahas: "6² + 8² = 10², jadi segitiganya siku-siku. Luasnya 6 × 8 dibagi 2 = 24 cm²." },
  { topik: A, tanya: "Berapa suku ke-10 dari barisan 3, 7, 11, 15, …?", opsi: ["36", "37", "39", "43"], benar: 2, bahas: "Bedanya 4, jadi suku ke-10 = 3 + 9 × 4 = 39." },
  { topik: K, tanya: "Berapa banyak bilangan dua angka yang kedua angkanya berbeda?", opsi: ["90", "72", "80", "81"], benar: 3, bahas: "Angka puluhan punya 9 pilihan (1 sampai 9). Angka satuan punya 9 pilihan (0 sampai 9, kecuali angka puluhan). Jadi 9 × 9 = 81." },
  { topik: T, tanya: "Berapa FPB dari 84 dan 126?", opsi: ["14", "21", "42", "63"], benar: 2, bahas: "84 = 2 × 42 dan 126 = 3 × 42. Karena 2 dan 3 tidak punya faktor bersama, FPB-nya 42." },
  { topik: G, tanya: "Berapa besar setiap sudut dalam segi enam beraturan?", opsi: ["108°", "120°", "135°", "144°"], benar: 1, bahas: "Jumlah sudut dalam segi enam (6 − 2) × 180° = 720°. Dibagi 6 = 120°." },
  { topik: T, tanya: "Berapa banyak faktor positif dari 72?", opsi: ["8", "9", "10", "12"], benar: 3, bahas: "72 = 2³ × 3², jadi banyak faktornya (3 + 1) × (2 + 1) = 12." },
  { topik: G, tanya: "Sebuah lingkaran menyinggung keempat sisi persegi yang panjang sisinya 14 cm. Berapa luas lingkaran itu? (π = 22/7)", opsi: ["44 cm²", "88 cm²", "154 cm²", "196 cm²"], benar: 2, bahas: "Garis tengah lingkaran sama dengan sisi persegi, jadi jari-jarinya 7 cm. Luasnya 22/7 × 7 × 7 = 154 cm²." },
  { topik: K, tanya: "Sebuah kotak berisi 5 bola merah dan 3 bola biru. Dua bola diambil sekaligus secara acak. Berapa peluang keduanya merah?", opsi: ["5/14", "5/8", "25/64", "3/28"], benar: 0, bahas: "Cara mengambil 2 bola merah: 10. Cara mengambil 2 bola dari 8: 28. Peluangnya 10/28 = 5/14." },
  { topik: A, tanya: "Jika f(x) = 2x² − 3x + 1, berapa nilai f(3)?", opsi: ["8", "10", "12", "16"], benar: 1, bahas: "2 × 9 − 3 × 3 + 1 = 18 − 9 + 1 = 10." },
  { topik: G, tanya: "Perbandingan panjang rusuk dua kubus adalah 2 : 3. Berapa perbandingan volumenya?", opsi: ["2 : 3", "4 : 9", "6 : 9", "8 : 27"], benar: 3, bahas: "Perbandingan volume adalah pangkat tiga dari perbandingan rusuk: 2³ : 3³ = 8 : 27." },
  { topik: T, tanya: "Berapa angka satuan dari 3²⁰²⁷?", opsi: ["1", "3", "7", "9"], benar: 2, bahas: "Angka satuan pangkat 3 berulang 3, 9, 7, 1. Sisa 2027 dibagi 4 adalah 3, jadi angka satuannya 7." },
  { topik: K, tanya: "Ada berapa susunan huruf berbeda dari kata BUKU?", opsi: ["6", "12", "18", "24"], benar: 1, bahas: "Empat huruf dengan U muncul dua kali: 24 dibagi 2 = 12." },
  { topik: G, tanya: "Sebuah balok berukuran 3 cm × 4 cm × 12 cm. Berapa panjang diagonal ruangnya?", opsi: ["12 cm", "13 cm", "15 cm", "19 cm"], benar: 1, bahas: "Akar dari 3² + 4² + 12² = akar dari 169 = 13 cm." },
  { topik: K, tanya: "Dua dadu dilempar bersamaan. Berapa peluang jumlah mata dadunya 7?", opsi: ["1/12", "1/9", "1/6", "1/4"], benar: 2, bahas: "Ada 6 pasangan yang berjumlah 7 dari 36 kemungkinan, jadi peluangnya 1/6." },
  { topik: A, tanya: "Harga 3 pensil dan 2 buku Rp17.000. Harga 1 pensil dan 1 buku Rp7.000. Berapa harga 1 pensil?", opsi: ["Rp2.000", "Rp3.000", "Rp4.000", "Rp5.000"], benar: 1, bahas: "Dua pensil dan dua buku Rp14.000. Selisihnya dengan Rp17.000 adalah harga 1 pensil, yaitu Rp3.000." },
  { topik: T, tanya: "Berapa banyak bilangan prima antara 20 dan 40?", opsi: ["3", "4", "5", "6"], benar: 1, bahas: "Bilangan primanya 23, 29, 31, dan 37. Jadi ada 4." },
];

export type Jawaban = Record<number, number>;

/** Semua jawaban benar kecuali yang diganti; nilai null berarti kosong. */
const susun = (ganti: Record<number, number | null>): Jawaban => {
  const j: Jawaban = {};
  soalUjian.forEach((s, i) => { const g = ganti[i + 1]; if (g !== null) j[i] = g ?? s.benar; });
  return j;
};
/** Hasil Paket 1 di desain: 12 benar, 6 salah, 2 kosong. */
export const jawabanPaket1 = susun({ 4: 0, 7: 1, 11: 0, 14: 1, 15: null, 16: 3, 17: 0, 18: null });
/** Keadaan Paket 2 di desain: 17 dijawab, 1 ragu-ragu, 2 kosong. */
export const jawabanContoh = susun({ 4: 0, 7: 1, 11: 0, 15: null, 17: 0, 18: null });

export const nilai = (jawaban: Jawaban) => {
  const benar = soalUjian.filter((s, i) => jawaban[i] === s.benar).length;
  const kosong = soalUjian.filter((_, i) => jawaban[i] === undefined).length;
  const topik = topikUjian.map((nama) => {
    const nomor = soalUjian.map((s, i) => ({ s, i })).filter((x) => x.s.topik === nama);
    return { nama, total: nomor.length, benar: nomor.filter((x) => jawaban[x.i] === x.s.benar).length };
  });
  // Seri dimenangkan topik terakhir, sesuai urutan di desain.
  const terlemah = topik.reduce((a, b) => (b.benar / b.total <= a.benar / a.total ? b : a)).nama;
  return { benar, kosong, salah: soalUjian.length - benar - kosong, skor: Math.round((benar / soalUjian.length) * 100), topik, terlemah };
};
