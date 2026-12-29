// Mode Anak untuk TK sampai SD kelas 3. Nama lomba, tanggal, dan soalnya contoh.
import type { Saring } from "./daftar-lomba";

export type Gambar = "apel" | "ikan" | "bunga" | "balon" | "bintang" | "lingkaran" | "segitiga" | "persegi";
/** Satu kotak: gambar yang diulang `n` kali, atau angka. */
export type Keping = { gambar?: Gambar; n?: number; angka?: number };
export type Soal = { tanya: string; atas: Keping[]; tambah?: boolean; kosong?: boolean; pilihan: Keping[]; benar: number };
export type Jenis = "hitung" | "bentuk" | "pola" | "banyak" | "tambah" | "beda" | "campur";
export type Level = { nama: string; ikon: string; jenis: Jenis; tips: string };
/** Gambar peta di Mode Anak dan banner orang tua. Berkasnya di GambarPeta.tsx. */
export type Peta = "pulau" | "salju";
export type LombaAnak = { slug: string; nama: string; peta: Peta; ikon: string; warna: string; mulai: string; tanggal: string; teks: string; level: Level[] };

const L = (nama: string, ikon: string, jenis: Jenis, tips: string): Level => ({ nama, ikon, jenis, tips });
const final = L("Final", "piala", "campur", "Minta anak menghitung sendok, menebak bentuk piring, lalu menyusunnya berpola.");
export const lombaAnak: LombaAnak[] = [
  { slug: "matematika", nama: "Lomba Matematika Cilik", peta: "pulau", ikon: "buku", warna: "bg-kuning", mulai: "2027-03-27", tanggal: "27 Mar 2027", teks: "Berhitung, bentuk, pola, dan penjumlahan.",
    level: [
      L("Berhitung", "rumah", "hitung", "Hitung sendok bersama saat menata meja makan."),
      L("Bentuk", "kaca", "bentuk", "Cari benda berbentuk lingkaran dan persegi di rumah."),
      L("Pola", "tugas", "pola", "Susun kancing merah dan biru bergantian, lalu minta anak melanjutkan."),
      L("Lebih Banyak", "toko", "banyak", "Bandingkan dua mangkuk buah: mana yang lebih banyak?"),
      L("Tambah", "buku", "tambah", "Tambahkan dua kelompok mainan, lalu hitung semuanya."),
      final,
    ] },
  { slug: "logika", nama: "Lomba Logika Cilik", peta: "salju", ikon: "kaca", warna: "bg-teal", mulai: "2027-04-24", tanggal: "24 Apr 2027", teks: "Pola, bentuk, dan mencari yang berbeda.",
    level: [
      L("Pola", "tugas", "pola", "Tepuk tangan dan hentak kaki bergantian, lalu tebak urutannya."),
      L("Cari Bentuk", "kaca", "bentuk", "Cari benda berbentuk segitiga saat jalan-jalan."),
      L("Yang Beda", "rumah", "beda", "Kumpulkan empat benda, satu berbeda. Minta anak menunjuknya."),
      L("Lebih Banyak", "toko", "banyak", "Bandingkan jumlah kancing di dua baju."),
      L("Berhitung", "buku", "hitung", "Hitung anak tangga setiap kali naik."),
      final,
    ] },
  { slug: "berhitung", nama: "Lomba Berhitung Ceria", peta: "salju", ikon: "toko", warna: "bg-oranye", mulai: "2027-05-15", tanggal: "15 Mei 2027", teks: "Menghitung, membandingkan, dan menjumlahkan.",
    level: [
      L("Hitung Benda", "toko", "hitung", "Hitung belanjaan bersama saat pulang dari pasar."),
      L("Lebih Banyak", "rumah", "banyak", "Bandingkan jumlah kursi di dua ruangan."),
      L("Tambah", "buku", "tambah", "Tambahkan jari tangan kanan dan kiri."),
      L("Hitung Cepat", "kaca", "hitung", "Hitung mobil merah yang lewat dalam satu menit."),
      L("Tambah Lagi", "tugas", "tambah", "Simpan koin di dua celengan, lalu jumlahkan."),
      final,
    ] },
  { slug: "cermat", nama: "Lomba Cerdas Cermat Cilik", peta: "salju", ikon: "tugas", warna: "bg-langit", mulai: "2027-06-12", tanggal: "12 Jun 2027", teks: "Campuran hitung, pola, dan ketelitian.",
    level: [
      L("Yang Beda", "kaca", "beda", "Sembunyikan satu sendok di antara garpu, lalu minta anak mencarinya."),
      L("Berhitung", "rumah", "hitung", "Hitung bantal di rumah sebelum tidur."),
      L("Pola", "tugas", "pola", "Susun sandal besar dan kecil bergantian."),
      L("Bentuk", "toko", "bentuk", "Tebak bentuk kemasan makanan di dapur."),
      L("Tambah", "buku", "tambah", "Jumlahkan mainan mobil dan mainan hewan."),
      final,
    ] },
  { slug: "bentuk", nama: "Lomba Bentuk dan Pola", peta: "salju", ikon: "rumah", warna: "bg-hijau", mulai: "2027-07-10", tanggal: "10 Jul 2027", teks: "Mengenal bentuk dan melanjutkan pola.",
    level: [
      L("Bentuk", "rumah", "bentuk", "Gambar lingkaran, segitiga, dan persegi di kertas bekas."),
      L("Pola", "tugas", "pola", "Buat gelang dari dua warna manik bergantian."),
      L("Yang Beda", "kaca", "beda", "Susun empat balok, satu bentuknya berbeda."),
      L("Cari Bentuk", "toko", "bentuk", "Cari jendela berbentuk persegi saat jalan sore."),
      L("Pola Lagi", "buku", "pola", "Lanjutkan pola tepuk, tepuk, lompat."),
      final,
    ] },
];
export const cariLombaAnak = (slug: string) => lombaAnak.find((l) => l.slug === slug) ?? lombaAnak[0];

/** TK sampai SD kelas 3: akunnya dipegang orang tua. */
export const anakKecil = (s: Saring) => s.jenjang === "TK" || (s.jenjang === "SD" && Number(s.kelas.replace(/\D/g, "")) <= 3);
/** 0 untuk TK, selain itu nomor kelasnya. Menentukan besar angkanya. */
export const tingkatAnak = (s: Saring) => (s.jenjang === "TK" ? 0 : Math.min(3, Number(s.kelas.replace(/\D/g, "")) || 0));
/** Lomba yang diikuti anak, dari yang paling dekat. */
export const lombaIkut = (slug: string[]) => lombaAnak.filter((l) => slug.includes(l.slug)).sort((a, b) => a.mulai.localeCompare(b.mulai));
export const persenBintang = (l: LombaAnak, b?: number[]) => Math.round((totalBintang(b) / (l.level.length * 3)) * 100);
export const namaJenis: Record<Exclude<Jenis, "campur">, string> = { hitung: "Berhitung", bentuk: "Mengenal bentuk", pola: "Melanjutkan pola", banyak: "Membandingkan jumlah", tambah: "Penjumlahan", beda: "Mencari yang berbeda" };
export const totalBintang = (b: number[] = []) => b.reduce((x, y) => x + (y || 0), 0);
/** Level pertama yang belum punya bintang; kalau semua sudah, level terakhir. */
export const levelSekarang = (l: LombaAnak, b: number[] = []) => { const i = l.level.findIndex((_, n) => !b[n]); return i < 0 ? l.level.length - 1 : i; };

const acak = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const kocok = <T,>(x: T[]) => { const y = [...x]; for (let i = y.length - 1; i > 0; i--) { const j = acak(0, i); [y[i], y[j]] = [y[j], y[i]]; } return y; };
const benda: Gambar[] = ["apel", "ikan", "bunga", "balon", "bintang"];
const bentuk: Gambar[] = ["lingkaran", "segitiga", "persegi"];
const batasTambah = [5, 10, 20, 50];

/** Pilihan diacak, lalu dicatat letak yang benar. */
const jadi = (tanya: string, atas: Keping[], benar: Keping, lain: Keping[], sisa: Partial<Soal> = {}): Soal => {
  const pilihan = kocok([benar, ...lain]);
  return { tanya, atas, pilihan, benar: pilihan.indexOf(benar), ...sisa };
};
const angka = (n: number): [Keping, Keping[]] => [{ angka: n }, kocok([n - 2, n - 1, n + 1, n + 2].filter((x) => x > 0)).slice(0, 2).map((x) => ({ angka: x }))];

function satuSoal(jenis: Exclude<Jenis, "campur">, tingkat: number): Soal {
  const [g, h] = kocok(benda), b = kocok(bentuk);
  if (jenis === "hitung") { const n = acak(2, tingkat ? 10 : 6); return jadi(`Ada berapa ${g}?`, [{ gambar: g, n }], ...angka(n)); }
  if (jenis === "bentuk") return jadi(`Mana yang ${b[0]}?`, [], { gambar: b[0] }, [{ gambar: b[1] }, { gambar: b[2] }]);
  if (jenis === "pola") {
    const deret = kocok([[0, 1, 0, 1, 0], [0, 0, 1, 0, 0, 1], ...(tingkat ? [[0, 1, 2, 0, 1, 2], [0, 1, 1, 0, 1, 1]] : [])])[0].map((i) => b[i]);
    const jawab = deret[deret.length - 1];
    return jadi("Gambar apa berikutnya?", deret.slice(0, -1).map((x) => ({ gambar: x })), { gambar: jawab }, bentuk.filter((x) => x !== jawab).map((x) => ({ gambar: x })), { kosong: true });
  }
  if (jenis === "banyak") { const n = acak(3, tingkat ? 9 : 6); return jadi("Mana yang lebih banyak?", [], { gambar: g, n }, [{ gambar: h, n: acak(1, n - 1) }]); }
  if (jenis === "beda") return jadi("Mana yang berbeda?", [], { gambar: g }, [{ gambar: h }, { gambar: h }, { gambar: h }]);
  const maks = batasTambah[tingkat], x = acak(1, maks - 1), y = acak(1, maks - x);
  return jadi("Berapa jumlahnya?", x <= 5 && y <= 5 ? [{ gambar: g, n: x }, { gambar: g, n: y }] : [{ angka: x }, { angka: y }], ...angka(x + y), { tambah: true });
}

/** Lima soal acak. Final mencampur semua jenis. */
export function buatSoal(l: LombaAnak, nomor: number, tingkat: number): Soal[] {
  const { jenis } = l.level[nomor];
  if (jenis !== "campur") return Array.from({ length: 5 }, () => satuSoal(jenis, tingkat));
  return kocok(l.level.flatMap((x) => (x.jenis === "campur" ? [] : [x.jenis]))).map((x) => satuSoal(x, tingkat));
}
