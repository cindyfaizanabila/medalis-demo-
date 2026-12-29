"use client";

import { Check, ChevronDown, Lock } from "lucide-react";
import Link from "next/link";
import { BlokIkon } from "@/components/ui/BlokIkon";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Titik } from "@/components/ui/Titik";
import { warnaModul, type Modul } from "@/data/materi";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { materiSiswa } from "@/lib/materi";
import { targetAktif } from "@/lib/target";
import { BelumAda, TanpaTarget } from "./BelumAda";
import { Judul } from "./Judul";

/** Kartu modul, dihubungkan cabang pendek ke garis utama (tengahnya 27.5px dari kiri). */
function KartuModul({ modul: m, warna, pertama, kuning }: { modul: Modul; warna: string; pertama: boolean; kuning: boolean }) {
  return (
    <li className="relative">
      {/* Ruas garis utama dari titik sebelumnya (atau dari kartu cabang) sampai titik ini. */}
      {kuning && <span aria-hidden className={`absolute -left-[34px] w-[3px] bg-gold ${pertama ? "-top-3.5 h-[46px]" : "-top-11 h-[76px]"}`} />}
      <span aria-hidden className="absolute -left-[26px] top-1/2 h-[3px] w-[27px] -translate-y-1/2 opacity-50" style={{ background: warna }} />
      <Titik warna={warna} className="!absolute -left-[40.5px] top-1/2 -translate-y-1/2" />
      <Link href={`/materi/${m.slug}`} style={{ "--w": warna } as React.CSSProperties}
        className="kartu group/kartu relative flex h-16 items-center overflow-hidden pr-4 transition-[border-color,box-shadow] duration-300 hover:border-[--w] hover:[box-shadow:0_6px_20px_color-mix(in_srgb,var(--w)_28%,transparent)] sm:pr-5">
        <BlokIkon ikon={m.ikon} warna={warna} />
        <strong className="flex-1 px-3 text-sm font-semibold leading-snug sm:px-4">{m.judul}</strong>
        <span className="hidden w-32 sm:block lg:w-48"><ProgressBar persen={m.persen} label={`Progres ${m.judul}`} /></span>
        <span className={`w-11 text-right text-kecil font-semibold ${m.persen ? "" : "text-muted"}`}>{m.persen}%</span>
      </Link>
    </li>
  );
}

export function DaftarMateri() {
  const k = useKeadaan();
  const t = targetAktif(k);
  if (!t) return <TanpaTarget />;
  if (!t.materiAda) return <><Judul judul={`Materi ${t.nama}`} /><BelumAda judul="Materi belum diisi" teks={`Contoh materi baru dibuat untuk OSN Matematika. Modul ${t.nama} menyusul.`} href="/ringkasan" tombol="Kembali ke Ringkasan" /></>;
  const materi = materiSiswa(k);
  // Topik terlemah mengikuti kesiapan terbaru.
  const lemah = t.topik.find((x) => x.terlemah)?.nama;

  return (
    <>
      <Judul judul={`Materi ${t.nama}`} />
      {/* Garis menghubungkan kartu cabang. Tiap ruas kuning hanya kalau modulnya sudah dikerjakan. */}
      <div className="relative space-y-3.5">
        {materi.map((m, i) => {
          const akhir = i === materi.length - 1, tuntas = m.dibaca === m.total ? "bg-gold" : "bg-line";
          return (
          <div key={m.slug} className="relative">
          {!akhir && <span aria-hidden className={`absolute left-[26px] top-full h-3.5 w-[3px] ${tuntas}`} />}
          <details open={i === 0} className="group relative" {...gerak({ y: 16, tunda: 60 + i * 60, lama: 450 })}>
            <summary className="kartu group/kartu relative flex min-h-[72px] cursor-pointer list-none items-center gap-3 overflow-hidden pr-4 shadow-angkat transition-[border-color] duration-200 hover:border-primary [&::-webkit-details-marker]:hidden sm:pr-5">
              <BlokIkon ikon={m.ikon} warna={m.warna} className="w-[84px]" />
              <span className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-0.5 py-2.5">
                <h2 className="text-base font-bold">{m.nama}</h2>
                {m.nama === lemah && <span className="tag">Topik terlemah</span>}
                {m.dibaca === m.total && <span className="tag gap-1"><Check aria-hidden size={12} strokeWidth={3} />Selesai</span>}
                <span className="text-kecil text-muted max-sm:w-full sm:ml-auto">{m.dibaca} dari {m.total} modul, {m.latihan} latihan</span>
              </span>
              <ChevronDown aria-hidden size={20} className="shrink-0 text-muted transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="relative pl-[60px] pt-3.5">
              <span aria-hidden className={`absolute left-[26px] top-0 w-[3px] ${akhir ? "bottom-8" : "bottom-0"} ${tuntas}`} />
              <ul className="space-y-3">{m.modul.map((x, n) => <KartuModul key={x.slug} modul={x} warna={warnaModul[n % warnaModul.length]} pertama={!n} kuning={x.persen > 0} />)}</ul>
              {m.latihanAda && <Link href={`/latihan/${m.slug}`} className="tombol-utama mb-2 mt-4">Latihan {m.nama}</Link>}
            </div>
          </details>
          </div>
          );
        })}
      </div>
      <section className="kartu flex flex-wrap items-center gap-4 p-5 shadow-angkat" {...gerak({ y: 20, tunda: 320, lama: 450 })}>
        <span aria-hidden className="grid size-10 place-items-center rounded-full bg-navy-soft text-primary"><Lock size={20} /></span>
        <div className="flex-1"><h2 className="text-base font-semibold">Ketaksamaan, pendalaman</h2><p className="mt-1 text-kecil text-muted">2 modul untuk tahap Provinsi dan Nasional</p></div>
        <Link href="/paket" className="flex min-h-11 items-center text-kecil font-semibold text-primary hover:underline">Buka dengan Premium</Link>
      </section>
    </>
  );
}
