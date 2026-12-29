// Data contoh untuk dashboard. Nama dan email awal ada di src/lib/keadaan.tsx karena bisa diubah di Pengaturan.
export const siswa = { paket: "Paket Free", tanggal: "Sabtu, 6 Februari 2027" };

export const riwayat = [
  { kegiatan: "Tryout OSN Matematika Paket 1", hasil: "Skor 60, 3 hari lalu" },
  { kegiatan: "Latihan Teori Bilangan", hasil: "8 dari 10 benar, 3 hari lalu" },
  { kegiatan: "Latihan Aljabar", hasil: "9 dari 10 benar, 1 minggu lalu" },
];

/** Minggu ini, Senin sampai Minggu. Hari contohnya Sabtu. */
export const mingguIni = [["Sen", false], ["Sel", false], ["Rab", true], ["Kam", true], ["Jum", true], ["Sab", true], ["Min", false]] as const;
export const HARI_KE = 5;
export const hariBelajar = mingguIni.filter(([, ya]) => ya).length;
/** Hari belajar berturut-turut sampai hari ini. */
export const beruntun = [...mingguIni.slice(0, HARI_KE + 1)].reverse().findIndex(([, ya]) => !ya);
