"use client";

import Link from "next/link";
import { gerak } from "@/lib/gerak";
import { useKeadaan, useSisaWaktu } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";

/** Panel utama dashboard: tryout yang berjalan, langkah berikutnya, atau ajakan memilih lomba. */
export function BannerLatihan() {
  const k = useKeadaan();
  const sisa = useSisaWaktu();
  const t = targetAktif(k);
  const menit = sisa === null ? null : Math.ceil(sisa / 60);
  const isi = k.ujian && menit !== null
    ? { label: "OSN Matematika", judul: "Tryout Paket 2 masih berjalan", teks: `Sisa waktu ${menit} menit. Timer tetap berjalan walau kamu keluar.`, tombol: "Lanjutkan Tryout", href: "/ujian", angka: menit, ket: "menit tersisa" }
    : t
      ? { label: t.nama, judul: t.langkah.judul, teks: `${t.langkah.judul.startsWith("Latih ") ? "Topik terlemahmu di tryout terakhir. " : ""}${t.langkah.info}`, tombol: t.langkah.tombol, href: t.langkah.href, angka: t.hari, ket: `hari lagi ke ${t.sebutan}` }
      : { judul: "Pilih lomba pertamamu", teks: "Setelah memilih, materi, latihan, dan tryout tersusun sesuai lomba dan bidangnya.", tombol: "Lihat Semua Lomba", href: "/jelajah" };

  return (
    <section className="di-gelap relative flex flex-col gap-6 rounded-3xl bg-gradient-to-br from-dark via-primary to-biru p-6 text-on-dark md:min-h-[186px] md:flex-row md:items-center md:px-8 md:py-6" {...gerak({ y: 24, tunda: 60, lama: 500 })}>
      <div className="flex-1">
        {isi.label && <span className="rounded-full bg-kuning px-3 py-1 text-kecil font-semibold text-ink">{isi.label}</span>}
        <h2 className="mt-3 text-xl font-bold leading-tight lg:text-[22px]">{isi.judul}</h2>
        <p className="mt-2 max-w-[520px] text-on-dark-muted">{isi.teks}</p>
        <Link href={isi.href} className="tombol-utama mt-4">{isi.tombol}</Link>
      </div>
      {isi.angka !== undefined && (
        <p className="md:w-[150px]" {...gerak({ s: 0.6, tunda: 250, pegas: true })}>
          <span className="block text-5xl font-bold leading-none text-gold xl:text-6xl">{isi.angka}</span>
          <span className="text-kecil text-on-dark-muted">{isi.ket}</span>
        </p>
      )}
      <div aria-hidden className="hidden w-[156px] self-stretch xl:block" />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden [clip-path:inset(-60px_0_0_0)] xl:block">
        <img src="/assets/dashboard-siswa.png" alt="" className="absolute bottom-0 right-8 w-[156px]" {...gerak({ y: 320, o: 1, tunda: 150, lama: 900 })} />
      </div>
    </section>
  );
}
