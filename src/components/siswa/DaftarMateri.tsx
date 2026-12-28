"use client";

import { Check, ChevronDown, Lock } from "lucide-react";
import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { materi } from "@/data/materi";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";
import { BelumAda, TanpaTarget } from "./BelumAda";
import { Judul } from "./Judul";

export function DaftarMateri() {
  const k = useKeadaan();
  const t = targetAktif(k);
  if (!t) return <TanpaTarget />;
  if (!t.materiAda) return <><Judul judul={`Materi ${t.nama}`} /><BelumAda judul="Materi belum diisi" teks={`Contoh materi baru dibuat untuk OSN Matematika. Modul ${t.nama} menyusul.`} href="/ringkasan" tombol="Kembali ke Ringkasan" /></>;
  const total = materi.reduce((a, m) => a + m.total, 0), dibaca = materi.reduce((a, m) => a + m.dibaca, 0);
  // Topik terlemah mengikuti kesiapan terbaru.
  const lemah = t.topik.find((x) => x.terlemah)?.nama;

  return (
    <>
      <Judul judul={`Materi ${t.nama}`} teks={`${total} modul sesuai kisi-kisi. Kamu sudah membaca ${dibaca}.`} />
      <div className="space-y-3">
        {materi.map((m, i) => {
          const persen = Math.round((m.dibaca / m.total) * 100);
          return (
            <details key={m.slug} open={i === 0} className="kartu group shadow-angkat" {...gerak({ y: 20, tunda: 60 + i * 60, lama: 450 })}>
              <summary className="flex cursor-pointer list-none flex-wrap items-center gap-4 rounded-2xl px-5 py-4 hover:bg-bg sm:flex-nowrap [&::-webkit-details-marker]:hidden">
                <img src={`/assets/${m.ikon}.svg`} alt="" width={40} height={40} />
                <div className="flex-1 basis-[calc(100%-80px)] sm:basis-0">
                  <h2 className="flex flex-wrap items-center gap-2 text-base font-semibold">{m.nama}
                    {m.nama === lemah && <span className="tag">Topik terlemah</span>}
                    {persen === 100 && <span className="flex items-center gap-1 rounded-full bg-navy-soft px-2.5 py-1 text-kecil font-medium text-primary"><Check aria-hidden size={14} />Selesai</span>}
                  </h2>
                  <p className="mt-1 text-kecil text-muted">{m.dibaca} dari {m.total} modul, {m.latihan} latihan</p>
                </div>
                <div className="flex-1 sm:w-[200px] sm:flex-none"><ProgressBar persen={persen} label={`Modul ${m.nama} dibaca`} /></div>
                <strong className="w-11 text-right text-kecil">{persen}%</strong>
                <ChevronDown aria-hidden size={18} className="transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="border-t border-line px-5 pb-5 pt-2 sm:pl-[76px]">
                {m.modul.length > 0 ? (
                  <ul>{m.modul.map((x, n) => (
                    <li key={x.slug} className="flex min-h-11 items-center justify-between gap-3"><span>{n + 1}. {x.judul}</span><Link href={`/materi/${x.slug}`} aria-label={`Baca ${x.judul}`} className="flex min-h-11 items-center px-2 text-kecil font-semibold text-primary hover:underline">Baca</Link></li>
                  ))}</ul>
                ) : <p className="py-3 text-muted">Daftar modul {m.nama} belum diisi.</p>}
                {m.sisa && <p className="py-2 text-kecil text-muted">dan {m.sisa} modul lain</p>}
                {m.latihanAda && <Link href={`/latihan/${m.slug}`} className="tombol-utama mt-2">Latihan {m.nama}</Link>}
              </div>
            </details>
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
