export const berita = [
  { slug: "kebiasaan-berpikir-kritis", kategori: "Info lomba", gambar: "berita-1", warna: "bg-primary", teks: "text-on-dark-muted", tombol: "[--isi:var(--surface)] [--tulis:var(--ink)] [--dasar:var(--on-dark)]",
    judul: "Cara Siswa SMP Membangun Kebiasaan Berpikir Kritis",
    ringkas: "Masa Sekolah Menengah Pertama (SMP) menjadi fase penting untuk melatih siswa agar tidak sekadar menghafal..." },
  { slug: "duo-srikandi-medali-emas", kategori: "Panggung Juara", gambar: "berita-2", warna: "bg-gradient-to-b from-[#ba7e0d] to-[#a06808]", teks: "text-on-dark", tombol: "[--isi:var(--surface)] [--tulis:var(--ink)] [--dasar:var(--on-dark)]",
    judul: "Duo Srikandi SMP Harumkan Nama Sekolah Lewat Medali Emas Olimpiade",
    ringkas: "Dua siswi Sekolah Menengah Pertama (SMP) berhasil meraih medali emas pada ajang olimpiade pelajar" },
  { slug: "dari-ruang-kelas-ke-panggung-juara", kategori: "Prestasi Pelajar", gambar: "berita-3", warna: "bg-dark", teks: "text-on-dark-muted", tombol: "[--isi:var(--surface)] [--tulis:var(--ink)] [--dasar:var(--on-dark)]",
    judul: "Dari Ruang Kelas ke Panggung Juara: Kisah Siswa SMP Raih Piala Bergengsi",
    ringkas: "Senyum bangga terpancar saat seorang siswa Sekolah Menengah Pertama (SMP) mengangkat piala kemenangan" },
];

const kartu = berita.map((b) => ({ ...b, gambar: `${b.gambar}.png` }));
/** Kartu di Landing: berita berkartu kuning paling kiri, lalu artikel terbaru dan dua berita lain. */
export const beritaBeranda = [
  kartu[1],
  { slug: "persiapan-osn-matematika-2027", kategori: "Lomba", gambar: "artikel-01.jpg", warna: "bg-biru", teks: "text-on-dark", tombol: "[--isi:var(--surface)] [--tulis:var(--ink)] [--dasar:var(--on-dark)]",
    judul: "Persiapan OSN Matematika 2027 sudah dibuka",
    ringkas: "Siswa bisa mulai mengerjakan latihan soal sejak sekarang. Materinya meliputi aljabar, geometri, dan logika." },
  kartu[0], kartu[2],
];

// Wajahnya dipotong dari foto di desain, bukan foto pemberi testimoni. Ganti keduanya sebelum situs tayang.
export const testimoni = [
  { nama: "Rafi Pratama", info: "Siswa kelas 8, peserta OSN Matematika", foto: "wajah-rafi",
    isi: "Tryout-nya mirip soal lomba sungguhan, jadi aku lebih percaya diri saat seleksi OSN. Materinya juga mudah diikuti." },
  { nama: "Ibu Sinta Wulandari", info: "Orang tua siswa kelas 7", foto: "wajah-sinta",
    isi: "Laporan belajarnya jelas. Saya bisa tahu bagian mana yang perlu dibantu tanpa harus menebak-nebak." },
  { nama: "Pak Hendra Kusuma", info: "Guru pembina olimpiade SMP", foto: "wajah-hendra",
    isi: "Modul dan latihannya runtut, sangat membantu saya membimbing siswa yang menyiapkan olimpiade." },
  { nama: "Layla Majnun", info: "Siswa SMP, Malang", foto: "wajah-layla",
    isi: "Pembahasannya jelas, saya tidak lagi menghafal jawaban." },
  { nama: "Raditya Putra", info: "Siswa SMP, Jakarta", foto: "wajah-raditya",
    isi: "Sekarang saya tahu bagian mana yang harus diulang." },
  { nama: "Tintiana", info: "Siswa SMP, Ngawi", foto: "wajah-tintiana",
    isi: "Simulasi lomba membuat saya lebih tenang saat ujian." },
];

export const tanyaJawab = [
  { tanya: "Apakah Medalis mendaftarkan saya ke lomba?", jawab: "Tidak. Pendaftaran tetap lewat penyelenggara atau sekolah. Medalis membantu persiapannya." },
  { tanya: "Bisa masuk tanpa akun Google?", jawab: "Belum. Saat ini Medalis hanya bisa dimasuki dengan akun Google." },
  { tanya: "Apakah Tutor Olimpix guru manusia?", jawab: "Bukan. Tutor Olimpix adalah pendamping belajar berbasis kecerdasan buatan." },
  { tanya: "Bagaimana cara berlangganan Premium?", jawab: "Selama beta, Premium diaktifkan oleh tim Medalis. Pembayaran online segera hadir." },
];
