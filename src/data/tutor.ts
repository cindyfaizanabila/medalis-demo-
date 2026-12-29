import { CalendarDays, Calculator, FlaskConical, Trophy, type LucideIcon } from "lucide-react";

/** `gambar`: data URL JPEG. Teks kosong berarti gambarnya tidak muat disimpan. */
export type Pesan = { dari: "tutor" | "siswa"; teks: string; gambar?: string };
export type Obrolan = { id: number; judul: string; pesan: Pesan[] };

export const KUOTA = 10; // Paket Free, sama dengan halaman Paket Belajar

// Contoh balasan. Tutor belum tersambung ke AI: balasan berikut ini dipakai bergiliran.
export const pancinganSoal = [
  "Oke, kita urai pelan-pelan. Apa saja yang sudah diketahui dari soalnya? Tulis angka atau syaratnya dulu.",
  "Bagus. Sekarang, apa sebenarnya yang ditanyakan? Coba tulis dengan kalimatmu sendiri.",
  "Coba dulu dengan angka yang lebih kecil. Pola apa yang kamu lihat?",
  "Dari pola itu, langkah apa yang bisa kamu pakai untuk angka aslinya?",
  "Cek lagi: apakah hasilmu memenuhi semua syarat di soal? Bagian mana yang masih ragu?",
];
export const pancinganUmum = [
  "Boleh, kita bahas bareng. Bagian mana yang sudah kamu pahami, dan mulai bingungnya di mana?",
  "Oke. Coba beri satu contoh sederhana dengan kata-katamu sendiri.",
  "Dari contoh itu, apa yang paling penting menurutmu? Tulis satu kalimat saja.",
  "Sekarang kembali ke pertanyaan awalmu. Apa yang berubah dari dugaanmu tadi?",
];

/** Balasan untuk pertanyaan yang disertai gambar. */
export const pancinganGambar = "Oke, kita bahas soal di gambarmu. Coba tulis dulu: apa saja yang diketahui, dan apa yang ditanyakan?";

/** Pembuka percakapan di halaman Tutor umum. `balas` adalah balasan pertama tutor. */
export const pembuka: { ikon: LucideIcon; warna: string; bidang: string; tanya: string; balas: string }[] = [
  { ikon: Calculator, warna: "#8b5cf6", bidang: "Matematika", tanya: "Apa bedanya FPB dan KPK?", balas: "Kita mulai dari contoh, yaitu 12 dan 18. Coba tulis semua faktor dari 12, lalu semua faktor dari 18. Angka terbesar mana yang muncul di keduanya?" },
  { ikon: FlaskConical, warna: "#22a3b9", bidang: "IPA", tanya: "Kenapa es mengapung di air?", balas: "Tebak dulu: kalau gelasnya sama besar, mana yang lebih berat, segelas penuh air atau segelas penuh es? Menurutmu apa hubungannya dengan mengapung?" },
  { ikon: CalendarDays, warna: "#f0806a", bidang: "Cara belajar", tanya: "Bantu aku menyusun jadwal belajar", balas: "Boleh. Dalam seminggu, hari apa saja yang biasanya kosong? Lalu berapa lama kamu bisa fokus dalam sekali belajar?" },
  { ikon: Trophy, warna: "#7bc043", bidang: "Memilih lomba", tanya: "Lomba apa yang cocok untukku?", balas: "Ceritakan sedikit: pelajaran apa yang paling kamu suka? Kamu lebih senang menghitung, mencoba percobaan, atau menulis?" },
];
