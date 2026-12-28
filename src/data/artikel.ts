import { berita } from "./berita";

// Artikel contoh. Di desain hanya artikel pertama yang isinya ditulis.
export type Artikel = { slug: string; kategori: string; judul: string; tanggal?: string; gambar: string; ringkas?: string };

const a = (nomor: string, slug: string, kategori: string, tanggal: string, judul: string): Artikel =>
  ({ slug, kategori, judul, tanggal, gambar: `artikel-${nomor}.jpg` });

export const sorotan = [
  a("01", "persiapan-osn-matematika-2027", "Lomba", "2 Jan 2027", "Persiapan OSN Matematika 2027 sudah dibuka"),
  a("02", "tryout-format-baru-smp", "Tryout", "28 Des 2026", "Tryout format baru untuk SMP sudah tersedia"),
  a("03", "membaca-hasil-kesiapan", "Tips", "25 Des 2026", "Cara membaca hasil kesiapan lomba kamu"),
];
export const konsep = [
  a("04", "pembahasan-soal-osn-tahun-lalu", "Matematika", "20 Des 2026", "Soal OSN Matematika tahun lalu dibahas langkah demi langkah"),
  a("05", "jadwal-lomba-bulan-depan", "Lomba", "18 Des 2026", "Jadwal lomba bulan depan dan cara mendaftar"),
  a("06", "menjaga-fokus-tryout-panjang", "Tips", "15 Des 2026", "Tips menjaga fokus saat mengerjakan tryout panjang"),
];
export const infoLomba = [
  a("07", "pola-soal-tiga-tahun", "Lomba", "22 Des 2026", "Pelajari pola soal olimpiade sains dari tiga tahun terakhir"),
  a("08", "pendaftaran-lomba-sains-nasional", "Sains", "21 Des 2026", "Pendaftaran lomba sains nasional dibuka sampai akhir bulan"),
  a("09", "rencana-belajar-mingguan", "Tips", "19 Des 2026", "Cara membuat rencana belajar mingguan yang realistis"),
  a("10", "jenis-soal-tes-skolastik", "SD", "17 Des 2026", "Kenali jenis soal di tes skolastik sebelum hari H"),
];
export const infoSamping = [
  a("11", "waktu-belajar-setelah-sekolah", "Tips", "16 Des 2026", "Tips memilih waktu belajar setelah pulang sekolah"),
  a("12", "penilaian-lomba-literasi-sd", "Lomba", "14 Des 2026", "Apa saja yang dinilai di lomba literasi tingkat SD"),
  a("13", "lomba-smp-tahun-ini", "Lomba", "12 Des 2026", "Lomba matematika dan sains untuk siswa SMP tahun ini"),
];

export const semuaArtikel: Artikel[] = [
  ...sorotan, ...konsep, ...infoLomba, ...infoSamping,
  ...berita.map((b) => ({ slug: b.slug, kategori: b.kategori, judul: b.judul, gambar: `${b.gambar}.png`, ringkas: b.ringkas })),
];
export const terkait = [sorotan[1], sorotan[2], konsep[1], konsep[2]];
