// Data contoh. Isi mengikuti gambar desain; tanggal lomba belum resmi.
export type Tahap = {
  nama: string; tanggal: string; mulai: string; tempat?: "Daring" | "Luring";
  /** Format soal per bidang. Kosong kalau tidak ada di desain. */
  format?: Record<string, string>; label?: string;
};
export type Isi = { topik: string[]; modul?: number; latihan: number; tryout: number };
export type Lomba = {
  slug: string; kode: string; inisial: string; nama: string; judul: string; edisi: string; tingkat: string;
  penyelenggara: string; warna: string; foto: string; medali?: string; logo?: string; kelas: [number, number];
  bidang: string[]; status: string; selesai?: boolean; isi?: string; deskripsi: string;
  caraDaftar: string; tenggat?: { mulai: string; tanggal: string; cara: string };
  tahapan: Tahap[]; persiapan: Record<string, Isi>;
  tanya?: { tanya: string; jawab?: string }[]; catatan: string;
};

const lewat = "Medalis tidak mendaftarkanmu ke lomba. Pendaftaran tetap lewat sekolah atau penyelenggara.";

export const daftarLomba: Lomba[] = [
  {
    slug: "osn", kode: "OSN", inisial: "OSN", nama: "Olimpiade Sains Nasional (OSN)", judul: "OSN 2027", edisi: "OSN 2027",
    tingkat: "Nasional", penyelenggara: "Puspresnas", warna: "bg-kuning", foto: "lomba-osn", medali: "medali-osn", logo: "logo-osn",
    kelas: [7, 8], bidang: ["Matematika", "IPA", "IPS"], status: "Pendaftaran dibuka sampai 14 Mar 2027",
    isi: "18 tryout, 120 latihan topik",
    deskripsi: "OSN adalah kompetisi sains berjenjang untuk siswa SMP, dari sekolah sampai nasional. Di Medalis kamu belajar sesuai kisi-kisi, latihan per topik, dan mencoba tryout format tahap berikutnya.",
    caraDaftar: "Lewat sekolah", tenggat: { mulai: "2027-03-14", tanggal: "14 Mar 2027", cara: "daftar lewat sekolah" },
    tahapan: [
      { nama: "Sekolah", tanggal: "20 Mar 2027", mulai: "2027-03-20", tempat: "Daring" },
      { nama: "Kabupaten/Kota", tanggal: "22–23 Apr 2027", mulai: "2027-04-22", tempat: "Daring", label: "OSN Kab/Kota",
        format: { Matematika: "20 soal, 120 menit", IPA: "30 soal, 120 menit" } },
      { nama: "Provinsi", tanggal: "20–21 Mei 2027", mulai: "2027-05-20", tempat: "Luring", label: "OSN Provinsi",
        format: { Matematika: "25 soal, 150 menit", IPA: "35 soal, 150 menit" } },
      { nama: "Nasional", tanggal: "5–10 Jul 2027", mulai: "2027-07-05", tempat: "Luring", label: "OSN Nasional",
        format: { Matematika: "10 soal uraian, dua hari", IPA: "Teori dan eksperimen, dua hari" } },
    ],
    persiapan: {
      Matematika: { topik: ["Aljabar", "Teori Bilangan", "Geometri", "Kombinatorika"], modul: 24, latihan: 50, tryout: 8 },
      IPA: { topik: ["Fisika", "Kimia", "Biologi", "Bumi dan Antariksa"], modul: 20, latihan: 40, tryout: 6 },
      // Sisa dari total OSN (120 latihan, 18 tryout). Topik IPS tidak ada di desain.
      IPS: { topik: [], latihan: 30, tryout: 4 },
    },
    tanya: [
      { tanya: "Bagaimana cara mendaftar OSN?", jawab: "Pendaftaran OSN dilakukan lewat sekolah. Tanyakan ke guru pembina olimpiade di sekolahmu sebelum batas pendaftaran." },
      { tanya: "Apakah boleh ikut lebih dari satu bidang?" },
      { tanya: "Kapan sebaiknya mulai persiapan?" },
    ],
    catatan: lewat,
  },
  {
    slug: "kmnr", kode: "KMNR", inisial: "KM", nama: "KMNR 2027", judul: "KMNR 2027", edisi: "KMNR 2027",
    tingkat: "Nasional", penyelenggara: "Klinik Pendidikan MIPA", warna: "bg-teal", foto: "lomba-kmnr", medali: "medali-intl", logo: "logo-kmnr",
    kelas: [7, 9], bidang: ["Matematika"], status: "Pendaftaran dibuka sampai 28 Feb 2027",
    isi: "6 tryout, 40 latihan topik",
    deskripsi: "KMNR melatih penalaran matematika lewat soal cerita sehari-hari. Di Medalis kamu berlatih per topik dan mencoba tryout format babak penyisihan.",
    caraDaftar: "Lewat sekolah atau mandiri", tenggat: { mulai: "2027-02-28", tanggal: "28 Feb 2027", cara: "daftar lewat sekolah atau mandiri" },
    tahapan: [
      { nama: "Penyisihan", tanggal: "18 Apr 2027", mulai: "2027-04-18", tempat: "Luring", label: "KMNR 2027", format: { Matematika: "30 soal, 90 menit" } },
      { nama: "Final", tanggal: "19 Jun 2027", mulai: "2027-06-19", tempat: "Luring", label: "KMNR Final", format: { Matematika: "20 soal, 120 menit" } },
    ],
    persiapan: { Matematika: { topik: ["Bilangan", "Aljabar", "Geometri dan Pengukuran", "Statistika dan Peluang"], modul: 16, latihan: 40, tryout: 6 } },
    catatan: lewat,
  },
  {
    slug: "omits", kode: "OMITS", inisial: "OM", nama: "OMITS 2027", judul: "OMITS 2027", edisi: "OMITS 2027",
    tingkat: "Nasional", penyelenggara: "HIMATIKA ITS", warna: "bg-oranye", foto: "lomba-omits",
    kelas: [8, 9], bidang: ["Matematika"], status: "Pendaftaran dibuka sampai 12 Mar 2027",
    isi: "4 tryout, 30 latihan topik",
    deskripsi: "OMITS adalah olimpiade matematika yang diadakan HIMATIKA ITS. Di Medalis kamu berlatih per topik dan mencoba tryout format babak penyisihan.",
    caraDaftar: "Mandiri", tenggat: { mulai: "2027-03-12", tanggal: "12 Mar 2027", cara: "daftar mandiri" },
    tahapan: [
      { nama: "Penyisihan", tanggal: "11 Apr 2027", mulai: "2027-04-11", tempat: "Daring", label: "OMITS 2027" },
      { nama: "Final", tanggal: "16 Mei 2027", mulai: "2027-05-16", tempat: "Luring", label: "OMITS Final" },
    ],
    persiapan: { Matematika: { topik: ["Aljabar", "Teori Bilangan", "Geometri", "Kombinatorika"], modul: 12, latihan: 30, tryout: 4 } },
    catatan: "Medalis tidak mendaftarkanmu ke lomba. Pendaftaran tetap lewat penyelenggara.",
  },
  {
    // Halaman detail KSM dan OMK tidak digambar. Hanya data dari kartunya yang dipakai.
    slug: "ksm", kode: "KSM", inisial: "KSM", nama: "Kompetisi Sains Madrasah (KSM)", judul: "KSM", edisi: "KSM",
    tingkat: "Nasional", penyelenggara: "Kementerian Agama", warna: "bg-langit", foto: "lomba-ksm", logo: "logo-ksm",
    kelas: [7, 8], bidang: ["Matematika", "IPA", "IPS"], status: "Tahap berikutnya 6 Apr 2027",
    isi: "9 tryout, 60 latihan topik",
    deskripsi: "KSM adalah kompetisi sains yang diadakan Kementerian Agama. Rincian tahapan dan topiknya belum diisi.",
    caraDaftar: "Belum diisi",
    tahapan: [{ nama: "Tahap berikutnya", tanggal: "6 Apr 2027", mulai: "2027-04-06", label: "KSM" }],
    persiapan: {}, catatan: lewat,
  },
  {
    slug: "omk", kode: "OMK", inisial: "OMK", nama: "Olimpiade Matematika Kota Malang", judul: "OMK Malang", edisi: "OMK Malang 2027",
    tingkat: "Kota", penyelenggara: "Dinas Pendidikan Kota Malang", warna: "bg-teal", foto: "lomba-omk", logo: "logo-omk",
    kelas: [7, 8], bidang: ["Matematika"], status: "Edisi 2027 selesai", selesai: true,
    deskripsi: "Olimpiade matematika tingkat kota yang diadakan Dinas Pendidikan Kota Malang. Edisi 2027 sudah selesai.",
    caraDaftar: "Belum diisi",
    tahapan: [{ nama: "Babak kota", tanggal: "23 Jan 2027", mulai: "2027-01-23", label: "OMK Malang" }],
    persiapan: {}, catatan: lewat,
  },
];

export const cariLomba = (slug: string) => daftarLomba.find((l) => l.slug === slug);

/** Hari ini di dunia contoh: Sabtu, 6 Februari 2027. */
export const HARI_INI = "2027-02-06";
export const selisihHari = (iso: string) => Math.round((Date.parse(iso) - Date.parse(HARI_INI)) / 86400000);

/** Hitung mundur: "H-42", atau "Hari ini". */
export const hMin = (hari: number) => (hari > 0 ? `H-${hari}` : "Hari ini");

export const teksKelas = (l: Lomba, sambung = "–") => `kelas ${l.kelas[0]}${sambung}${l.kelas[1]}`;
/** "Pendaftaran ... 22–23 Apr 2027" menjadi "22 sampai 23 Apr 2027". */
export const tanggalPanjang = (t: string) => t.replace("–", " sampai ");
/** Nama target, contoh "OSN Matematika" atau "KMNR". */
export const namaTarget = (l: Lomba, bidang: string) => (l.bidang.length > 1 ? `${l.kode} ${bidang}` : l.kode);
/** Tahap terdekat yang belum lewat. */
export const tahapDekat = (l: Lomba) => l.tahapan.find((t) => selisihHari(t.mulai) >= 0);

export type Saring = { jenjang: string; kelas: string };
export const kelasPer: Record<string, string[]> = {
  TK: ["TK A", "TK B"],
  SD: ["Kelas 1", "Kelas 2", "Kelas 3", "Kelas 4", "Kelas 5", "Kelas 6"],
  SMP: ["Kelas 7", "Kelas 8", "Kelas 9"],
  SMA: ["Kelas 10", "Kelas 11", "Kelas 12"],
};
/** Kelas siswa, contoh "SMP kelas 8" atau "TK A". */
export const teksSiswa = (s: Saring) => (!s.jenjang ? "semua kelas" : s.jenjang === "TK" ? s.kelas : `${s.jenjang} ${s.kelas.toLowerCase()}`);
/** Akun baru belum mengisi jenjang dan kelas. */
export const TANPA_KELAS: Saring = { jenjang: "", kelas: "" };
export const saringLomba = (s: Saring, cari = "") => {
  const kata = cari.trim().toLowerCase();
  const kelas = Number(s.kelas.replace(/\D/g, ""));
  return daftarLomba.filter((l) =>
    (!s.jenjang || s.jenjang === "SMP") && (!kelas || (kelas >= l.kelas[0] && kelas <= l.kelas[1])) &&
    (!kata || `${l.nama} ${l.kode} ${l.penyelenggara}`.toLowerCase().includes(kata)));
};
export const teksSaring = (s: Saring) => (s.kelas === "Semua kelas" || s.jenjang === "TK" ? s.jenjang : `${s.jenjang} ${s.kelas.toLowerCase()}`);
