"use client";

import Link from "next/link";
import { hMin } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { LAMA_UJIAN, useKeadaan, useSisaWaktu } from "@/lib/keadaan";
import { infoTarget } from "@/lib/target";
import { PanelAjakan, type IsiPanel } from "./PanelAjakan";

/** Isi panel saat Tryout Paket 2 sedang berjalan. */
export function useTryoutBerjalan(): IsiPanel | null {
  const { ujian } = useKeadaan();
  const sisa = useSisaWaktu();
  if (!ujian || sisa === null) return null;
  return { judul: "Tryout Paket 2 masih berjalan", label: "Waktu terpakai", persen: Math.round((1 - sisa / LAMA_UJIAN) * 100), kanan: `sisa ${Math.ceil(sisa / 60)} menit`, teks: "Timer tetap berjalan walau kamu keluar.", tombol: "Lanjutkan Tryout", href: "/ujian" };
}

/** Akun baru: jenjang, kelas, dan lombanya belum diisi. */
const Selamat = ({ nama }: { nama: string }) => (
  <section className="panel-malam relative overflow-hidden rounded-2xl p-6 sm:flex sm:min-h-[250px] sm:items-center sm:p-8" {...gerak({ y: 20, tunda: 60, lama: 450 })}>
    <div className="relative z-10 sm:max-w-[58%]">
      <h2 className="text-2xl font-bold leading-tight [overflow-wrap:anywhere] lg:text-[28px]">Selamat datang, {nama}</h2>
      <p className="mt-2 text-lg">Yuk pilih lomba kamu di sini</p>
      <Link href="/pilih-lomba" className="tombol-utama mt-5 !min-h-11 !px-6 !text-base">Pilih Lomba</Link>
    </div>
    <img src="/assets/bulan-teropong.webp" alt="" width={760} height={665} className="mx-auto mt-4 w-[230px] sm:absolute sm:right-4 sm:top-1/2 sm:mt-0 sm:w-[260px] sm:-translate-y-1/2 lg:right-12" />
  </section>
);

/** Panel utama dashboard: waktu dan kesiapan menuju lomba target terdekat, atau tryout yang sedang berjalan. */
export function BannerLatihan() {
  const k = useKeadaan();
  const berjalan = useTryoutBerjalan();
  const t = k.target.map((x) => infoTarget(x, k)).sort((a, b) => a.hari - b.hari)[0];
  if (!t || !k.kelas.jenjang) return berjalan ? <PanelAjakan kecil isi={berjalan} /> : <Selamat nama={k.nama} />;
  return (
    <PanelAjakan kecil
      isi={berjalan ?? { judul: `Siap menuju ${t.nama}?`, label: "Persiapanmu sampai hari ini", persen: t.kesiapan, angka: `${t.kesiapan}%`, tombol: "Lanjut", href: t.langkah.href }}
      kotak={[{ besar: hMin(t.hari) }]}
      onKlik={() => k.ubah({ aktif: t.lomba.slug })} />
  );
}
