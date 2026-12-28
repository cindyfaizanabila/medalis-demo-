// Soal contoh. Hanya soal ke-3 yang berasal dari gambar desain.
export type Soal = {
  tingkat: "mudah" | "sedang"; tanya: string; opsi: string[]; benar: number; bahas: string;
  /** Penjelasan khusus untuk pilihan salah tertentu. */
  catatan?: Record<number, string>;
};

export const latihan: Record<string, { judul: string; kesiapan: number; soal: Soal[] }> = {
  kombinatorika: {
    judul: "Latihan Kombinatorika",
    kesiapan: 35,
    soal: [
      { tingkat: "mudah", tanya: "Raka punya 4 baju dan 3 celana. Ada berapa pasangan baju dan celana yang berbeda?",
        opsi: ["7", "12", "24", "64"], benar: 1, bahas: "Setiap baju bisa dipasangkan dengan 3 celana, jadi 4 × 3 = 12." },
      { tingkat: "mudah", tanya: "Ada berapa cara menyusun 3 buku berbeda dalam satu baris?",
        opsi: ["3", "6", "9", "27"], benar: 1, bahas: "Posisi pertama 3 pilihan, kedua 2, ketiga 1. Jadi 3 × 2 × 1 = 6." },
      { tingkat: "sedang", tanya: "Dari 8 siswa akan dipilih 3 siswa untuk tim olimpiade. Ada berapa cara memilih tim itu?",
        opsi: ["24", "56", "336", "512"], benar: 1,
        bahas: "Urutan pemilihan tidak penting, jadi pakai kombinasi: 8 × 7 × 6 dibagi 3 × 2 × 1 = 56.",
        catatan: { 2: "336 menghitung urutan. Tim Ani, Budi, Citra sama dengan Citra, Budi, Ani, jadi bagi dengan 3 × 2 × 1. Hasilnya 56." } },
      { tingkat: "sedang", tanya: "Berapa banyak bilangan 3 angka berbeda yang bisa dibuat dari angka 1, 2, 3, 4, 5?",
        opsi: ["15", "60", "100", "125"], benar: 1, bahas: "Ratusan 5 pilihan, puluhan 4, satuan 3. Jadi 5 × 4 × 3 = 60." },
      { tingkat: "sedang", tanya: "Enam orang saling berjabat tangan, masing-masing pasangan satu kali. Berapa jabat tangan?",
        opsi: ["12", "15", "30", "36"], benar: 1, bahas: "Setiap jabat tangan memilih 2 orang dari 6: 6 × 5 dibagi 2 = 15." },
      { tingkat: "sedang", tanya: "Ada berapa susunan huruf berbeda dari kata MAMA?",
        opsi: ["4", "6", "12", "24"], benar: 1, bahas: "Huruf M dan A masing-masing muncul 2 kali: 4! dibagi (2! × 2!) = 6." },
      { tingkat: "sedang", tanya: "Lima orang duduk mengelilingi meja bundar. Ada berapa susunan duduk yang berbeda?",
        opsi: ["20", "24", "60", "120"], benar: 1, bahas: "Susunan yang hanya diputar dianggap sama, jadi (5 − 1)! = 24." },
      { tingkat: "sedang", tanya: "Ada 7 titik dan tidak ada 3 titik yang segaris. Berapa segitiga yang bisa dibuat?",
        opsi: ["21", "35", "42", "210"], benar: 1, bahas: "Pilih 3 titik dari 7: 7 × 6 × 5 dibagi 3 × 2 × 1 = 35." },
      { tingkat: "mudah", tanya: "Dua dadu dilempar. Ada berapa hasil dengan jumlah mata dadu 7?",
        opsi: ["5", "6", "7", "12"], benar: 1, bahas: "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Ada 6 hasil." },
      { tingkat: "mudah", tanya: "Dari 10 siswa dipilih seorang ketua dan seorang wakil. Ada berapa cara?",
        opsi: ["20", "45", "90", "100"], benar: 2, bahas: "Jabatannya berbeda, jadi urutan penting: 10 × 9 = 90." },
    ],
  },
};
