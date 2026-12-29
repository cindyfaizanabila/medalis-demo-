import { cariLomba, namaTarget, selisihHari, tahapDekat, type Lomba, type Tahap } from "@/data/daftar-lomba";
import type { Keadaan, Target } from "./keadaan";

const kesiapanAwal: Record<string, number[]> = {
  "osn/Matematika": [85, 70, 58, 35],
  "kmnr/Matematika": [55, 45, 25, 15],
};

export type InfoTarget = {
  lomba: Lomba; bidang: string; nama: string; hari: number; tahap: Tahap; sebutan: string;
  topik: { nama: string; persen: number; terlemah: boolean }[]; kesiapan: number; materiAda: boolean;
  langkah: { judul: string; info: string; tombol: string; href: string };
};

export function infoTarget(t: Target, k: Keadaan): InfoTarget {
  const lomba = cariLomba(t.slug)!;
  const tahap = tahapDekat(lomba) ?? lomba.tahapan[0];
  const osnMat = t.slug === "osn" && t.bidang === "Matematika";
  const nilai = [...(kesiapanAwal[`${t.slug}/${t.bidang}`] ?? [])];
  if (osnMat && k.latihan) nilai[3] = k.latihan.akhir;
  const nama = lomba.persiapan[t.bidang]?.topik ?? [];
  const rendah = Math.min(...nilai);
  const topik = nama.map((n, i) => ({ nama: n, persen: nilai[i] ?? 0, terlemah: nilai.length > 0 && nilai[i] === rendah }));
  const kesiapan = topik.length ? Math.round(topik.reduce((a, b) => a + b.persen, 0) / topik.length) : 0;

  let langkah = { judul: "Kerjakan latihan pertama", info: "Mulai dari topik mana saja.", tombol: "Lihat Materi", href: "/materi" };
  if (osnMat && k.latihan && !k.hasil)
    langkah = { judul: "Coba Tryout Paket 2", info: "20 soal, 120 menit, format tahap Kabupaten/Kota.", tombol: "Lihat Tryout", href: "/tryout" };
  else if (osnMat)
    langkah = { judul: "Latih Kombinatorika", info: "10 soal, sekitar 15 menit.", tombol: "Mulai Latihan", href: "/latihan/kombinatorika" };
  else if (t.slug === "kmnr")
    langkah = { judul: "Coba tryout pertama", info: "Supaya terlihat topik mana yang perlu dilatih.", tombol: "Lihat Tryout", href: "/tryout" };

  const sebutan = ["Penyisihan", "Final"].includes(tahap.nama) ? tahap.nama
    : tahap.nama === "Tahap berikutnya" ? "tahap berikutnya" : `tahap ${tahap.nama}`;
  return { lomba, bidang: t.bidang, nama: namaTarget(lomba, t.bidang), hari: selisihHari(tahap.mulai), tahap, sebutan, topik, kesiapan, materiAda: osnMat, langkah };
}

/** Halaman yang isinya milik satu lomba (memakai NavbarLomba). */
export const halamanLomba = (lokasi: string) => /^\/(ringkasan|materi|tryout|past-papers|tutor|info-jadwal|hasil)(\/|$)/.test(lokasi);

export const targetAktif = (k: Keadaan): InfoTarget | null => {
  const t = k.target.find((x) => x.slug === k.aktif) ?? k.target[0];
  return t ? infoTarget(t, k) : null;
};
