"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { Check, ChevronRight } from "lucide-react";
import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Segera } from "@/components/ui/Segera";
import { jawabanPaket1, nilai } from "@/data/ujian";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { infoTarget } from "@/lib/target";
import { Judul } from "./Judul";

const belajar = ["Sen", "Rab", "Kam", "Sab"];

export function RingkasanHasil() {
  const k = useKeadaan();
  const p1 = nilai(jawabanPaket1), p2 = k.hasil && nilai(k.hasil.jawaban);
  const hasil = [
    { nama: "Umum SMP 1", pendek: "Umum 1", tanggal: "10 Jan 2027", skor: 45, lemah: "Geometri", href: "" },
    { nama: "Umum SMP 2", pendek: "Umum 2", tanggal: "24 Jan 2027", skor: 55, lemah: "Geometri", href: "" },
    { nama: "OSN Paket 1", pendek: "Paket 1", tanggal: "3 Feb 2027", skor: p1.skor, lemah: p1.terlemah, href: "/hasil/1" },
    ...(p2 ? [{ nama: "OSN Paket 2", pendek: "Paket 2", tanggal: "6 Feb 2027", skor: p2.skor, lemah: p2.terlemah, href: "/hasil/2" }] : []),
  ];

  return (
    <>
      <Judul judul="Ringkasan Hasil" teks="Diperbarui setiap kali kamu latihan atau tryout."><Segera pesan="Laporan orang tua belum dibuat." className="tombol-sekunder">Bagikan ke Orang Tua</Segera></Judul>
      {k.target.length > 0 && (
        <ul className="!mt-6 grid gap-4 md:grid-cols-2">
          {k.target.map((t, i) => {
            const x = infoTarget(t, k);
            return (
              <li key={t.slug} className="kartu flex items-center gap-4 p-5 shadow-angkat" {...gerak({ y: 20, tunda: 60 + i * 60, lama: 450 })}>
                <LogoLomba lomba={x.lomba} className="size-11 rounded-xl" tanpaLogo={x.lomba.warna} />
                <div className="flex-1"><p className="mb-2 flex justify-between gap-2"><strong className="font-semibold">{x.nama}</strong><span className="text-kecil text-gold-text">{x.hari} hari lagi</span></p><ProgressBar persen={x.kesiapan} label={`Kesiapan ${x.nama}`} /><p className="mt-1.5 text-right text-kecil font-semibold">{x.kesiapan}% siap</p></div>
              </li>
            );
          })}
        </ul>
      )}
      <div className="!mt-4 grid gap-4 xl:grid-cols-[640fr_444fr]">
        <section className="kartu p-5 shadow-angkat" {...gerak({ y: 24, tunda: 120, lama: 500 })}>
          <h2 className="text-lg font-semibold">Skor tryout OSN Matematika</h2>
          {/* Sumbu 0 sampai 100, tinggi batang sebanding dengan skor. */}
          <div className="mt-7 grid grid-cols-[28px_1fr] gap-2 text-kecil">
            <div aria-hidden className="flex h-[160px] flex-col justify-between text-right text-muted"><span className="-mt-2">100</span><span>50</span><span className="-mb-2">0</span></div>
            <div className="relative">
              <div aria-hidden className="absolute inset-x-0 top-0 flex h-[160px] flex-col justify-between"><span className="h-px bg-line" /><span className="h-px bg-line" /><span className="h-px bg-muted" /></div>
              <ul className="relative grid" style={{ gridTemplateColumns: `repeat(${hasil.length}, minmax(0, 1fr))` }}>
                {hasil.map((h, i) => {
                  const akhir = i === hasil.length - 1;
                  return (
                    <li key={h.nama} className="text-center">
                      <div className="flex h-[160px] flex-col items-center justify-end [&>*]:shrink-0"><strong className="mb-1.5 text-kecil">{h.skor}</strong>
                        <span aria-hidden className={`batang w-10 rounded-t-lg sm:w-12 ${akhir ? "bg-gold" : "bg-navy-soft"}`} style={{ height: `${h.skor * 1.6}px`, "--tunda": `${200 + i * 70}ms` } as React.CSSProperties} /></div>
                      <span className={`mt-2 block ${akhir ? "font-bold" : ""}`}>{h.pendek}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>
        <section className="kartu p-5 shadow-angkat" {...gerak({ y: 24, tunda: 190, lama: 500 })}>
          <h2 className="text-lg font-semibold">Minggu ini</h2><p className="mt-3 font-semibold">4 dari 7 hari belajar</p>
          <ul className="mt-4 flex justify-between gap-1">
            {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"].map((h, i) => {
              const ya = belajar.includes(h);
              return <li key={h} className="text-center text-kecil text-muted"><span className={`mb-1.5 grid size-8 place-items-center rounded-full ${ya ? "bg-primary text-on-dark" : "border border-line"}`} {...(ya ? gerak({ s: 0.3, tunda: 350 + i * 70, pegas: true }) : {})}>{ya && <Check aria-label="Belajar" size={15} />}</span>{h}</li>;
            })}
          </ul>
        </section>
      </div>
      <section className="kartu relative !mt-4 overflow-x-auto p-5 shadow-angkat" {...gerak({ y: 24, tunda: 260, lama: 500 })}>
        <h2 className="text-lg font-semibold">Semua hasil</h2>
        <table className="mt-3 w-full min-w-[560px] text-left">
          <thead className="text-kecil"><tr>{["Tryout", "Tanggal", "Skor", "Topik terlemah"].map((h) => <th key={h} scope="col" className="h-10 font-semibold">{h}</th>)}<th><span className="sr-only">Buka</span></th></tr></thead>
          <tbody>
            {[...hasil].reverse().map((h) => (
              <tr key={h.nama} className="border-t border-line hover:bg-bg">
                <td className="h-12">{h.href ? <Link href={h.href} className="font-medium hover:underline">{h.nama}</Link> : h.nama}</td>
                <td className="text-kecil text-muted">{h.tanggal}</td><td className="font-bold">{h.skor}</td><td>{h.lemah}</td>
                <td className="w-10">{h.href && <Link href={h.href} aria-label={`Buka hasil ${h.nama}`} className="grid size-10 place-items-center"><ChevronRight aria-hidden size={18} /></Link>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
