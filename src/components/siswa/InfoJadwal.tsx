"use client";

import { ExternalLink } from "lucide-react";
import { TeksMedalis } from "@/components/ui/Medalis";
import { Segera } from "@/components/ui/Segera";
import { selisihHari, tanggalPanjang } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";
import { TanpaTarget } from "./BelumAda";
import { Judul } from "./Judul";

export function InfoJadwal() {
  const t = targetAktif(useKeadaan());
  if (!t) return <TanpaTarget />;
  const { lomba: l } = t;
  const dekat = [
    ...(l.tenggat ? [{ nama: "Pendaftaran", tag: "Sedang dibuka", hari: selisihHari(l.tenggat.mulai), teks: `${l.caraDaftar}, sampai ${l.tenggat.tanggal}`, aktif: true }] : []),
    ...l.tahapan.map((x) => ({ nama: x.nama, tag: x === t.tahap ? "Berikutnya" : "", hari: x === t.tahap ? selisihHari(x.mulai) : 0, teks: `${tanggalPanjang(x.tanggal)}${x.tempat ? `, ${x.tempat.toLowerCase()}` : ""}`, aktif: x === t.tahap })),
  ];
  const tautan = "flex min-h-11 items-center gap-2 text-kecil font-semibold text-primary hover:underline";
  return (
    <>
      <Judul judul={`Info dan jadwal ${l.judul}`} />
      <div key={l.slug} className="!mt-7 grid items-start gap-6 xl:grid-cols-[1fr_300px]">
        <ol className="kartu p-5 shadow-angkat sm:p-6" {...gerak({ y: 24, tunda: 60, lama: 500 })}>
          {dekat.map((x, i) => (
            <li key={x.nama} className="relative flex gap-4 pb-6 last:pb-0" {...gerak({ x: -24, tunda: 160 + i * 80 })}>
              {i < dekat.length - 1 && <span aria-hidden className="absolute left-[7px] top-5 h-[calc(100%-12px)] w-0.5 bg-line" />}
              <span aria-hidden className={`mt-1 size-4 shrink-0 rounded-full ${x.aktif ? "bg-gold" : "bg-line"}`} />
              <div className="flex-1"><h2 className="flex flex-wrap items-center gap-2 text-base font-semibold">{x.nama}{x.tag && <span className="rounded-full bg-navy-soft px-2.5 py-0.5 text-kecil font-medium text-primary">{x.tag}</span>}</h2><p className="mt-1 text-kecil text-muted">{x.teks}</p></div>
              {x.hari > 0 && <p className="text-kecil font-semibold text-gold-text">{x.hari} hari lagi</p>}
            </li>
          ))}
        </ol>
        <aside className="space-y-4" {...gerak({ x: 30, tunda: 130, lama: 500 })}>
          <section className="kartu p-5 shadow-angkat"><h2 className="flex items-center justify-between gap-2 text-base font-semibold">Pengingat<span className="rounded-full border border-dashed border-gold-text px-2.5 py-1 text-kecil font-medium text-gold-text">Segera hadir</span></h2><p className="mt-2 text-kecil text-muted">7 hari dan 1 hari sebelum tiap tahap</p></section>
          <section className="kartu p-5 shadow-angkat"><h2 className="text-base font-semibold">Dokumen</h2>
            <Segera pesan="Dokumen resmi belum diunggah." className={tautan}>Juknis resmi (PDF)<ExternalLink aria-hidden size={16} /></Segera>
            <Segera pesan="Alamat situs resmi belum diisi." className={tautan}>Situs penyelenggara<ExternalLink aria-hidden size={16} /></Segera></section>
          <p className="text-kecil text-muted"><TeksMedalis teks={l.catatan} /></p>
        </aside>
      </div>
    </>
  );
}
