// Data contoh. Tanggal dan daftar lomba belum resmi.
export type Paket = {
  /** Halaman lomba yang cocok, kalau ada. */
  href?: string; nama: string; tanggal: string; lomba: string[]; warna: string; medali: string;
  foto: { src: string; lebar: number; tinggi: number; atas: number; kanan: number };
};

export const paketLomba: Paket[] = [
  { href: "/lomba/osn", nama: "Olimpiade Sains Nasional", tanggal: "24 Jan 2027", lomba: ["OSN Kabupaten", "OSN Provinsi", "OSN Nasional"],
    warna: "bg-kuning", medali: "medali-osn", foto: { src: "siswa-osn", lebar: 132, tinggi: 177, atas: 30, kanan: -26 } },
  { nama: "Kompetisi Internasional", tanggal: "3 Mar 2027", lomba: ["SASMO", "AMO"],
    warna: "bg-teal", medali: "medali-intl", foto: { src: "siswa-intl", lebar: 90, tinggi: 144, atas: 50, kanan: 14 } },
  { href: "/lomba/kmnr", nama: "Pemula Matematika", tanggal: "10 Feb 2027", lomba: ["KMNR", "OMNAS"],
    warna: "bg-oranye", medali: "medali-pemula", foto: { src: "siswa-pemula", lebar: 158, tinggi: 204, atas: -9, kanan: -19 } },
  { nama: "Sains Terpadu", tanggal: "17 Feb 2027", lomba: ["OSN-K IPA", "KSN IPA"],
    warna: "bg-langit", medali: "medali-sains", foto: { src: "siswa-sains", lebar: 116, tinggi: 154, atas: 39, kanan: -2 } },
  // Tambahan di luar desain. Tanggalnya mengikuti data di daftar-lomba.ts.
  { href: "/lomba/omits", nama: "Olimpiade HIMATIKA ITS", tanggal: "11 Apr 2027", lomba: ["OMITS Penyisihan", "OMITS Final"],
    warna: "bg-oranye", medali: "medali-pemula", foto: { src: "lomba-omits", lebar: 116, tinggi: 154, atas: 39, kanan: -2 } },
  { href: "/lomba/osn", nama: "Ilmu Sosial Nasional", tanggal: "20 Mar 2027", lomba: ["OSN IPS"],
    warna: "bg-kuning", medali: "medali-osn", foto: { src: "lomba-omk", lebar: 116, tinggi: 154, atas: 39, kanan: -2 } },
  { href: "/lomba/ksm", nama: "Sains Madrasah", tanggal: "6 Apr 2027", lomba: ["KSM Matematika", "KSM IPA", "KSM IPS"],
    warna: "bg-langit", medali: "medali-sains", foto: { src: "lomba-ksm", lebar: 116, tinggi: 154, atas: 39, kanan: -2 } },
];
