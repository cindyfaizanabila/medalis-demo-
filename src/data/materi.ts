// Materi OSN Matematika dari gambar desain. Topik lain belum punya daftar modul.
export type Topik = {
  slug: string; nama: string; ikon: string; dibaca: number; total: number; latihan: number; terlemah?: boolean;
  modul: { slug: string; judul: string }[]; sisa?: number; latihanAda?: boolean;
};

export const materi: Topik[] = [
  { slug: "kombinatorika", nama: "Kombinatorika", ikon: "topik-kombinatorika", dibaca: 0, total: 6, latihan: 12, latihanAda: true, sisa: 3,
    modul: [
      { slug: "prinsip-pencacahan", judul: "Prinsip Pencacahan" },
      { slug: "permutasi-dan-kombinasi", judul: "Permutasi dan Kombinasi" },
      { slug: "prinsip-sarang-merpati", judul: "Prinsip Sarang Merpati" },
    ] },
  { slug: "geometri", nama: "Geometri", ikon: "topik-geometri", dibaca: 2, total: 6, latihan: 13, modul: [] },
  { slug: "teori-bilangan", nama: "Teori Bilangan", ikon: "topik-teori-bilangan", dibaca: 4, total: 6, latihan: 12, modul: [] },
  { slug: "aljabar", nama: "Aljabar", ikon: "topik-aljabar", dibaca: 6, total: 6, latihan: 13, modul: [] },
];

export const semuaModul = materi.flatMap((t) => t.modul.map((m, i) => ({ ...m, nomor: i + 1, topik: t })));
