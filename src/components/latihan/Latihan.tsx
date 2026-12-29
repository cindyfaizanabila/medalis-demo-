"use client";

import { Check, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Soal } from "@/data/soal";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { DialogSelesai } from "./DialogSelesai";
import { PilihanJawaban } from "./PilihanJawaban";

export function Latihan({ judul, kesiapan, soal }: { judul: string; kesiapan: number; soal: Soal[] }) {
  const [nomor, setNomor] = useState(0);
  const [jawaban, setJawaban] = useState<Record<number, number>>({});
  const [selesai, setSelesai] = useState(false);
  const { ubah } = useKeadaan();

  const s = soal[nomor];
  const dipilih = jawaban[nomor];
  const sudah = dipilih !== undefined;
  const tepat = dipilih === s.benar;
  const terakhir = nomor === soal.length - 1;
  const jumlahBenar = soal.filter((x, i) => jawaban[i] === x.benar).length;
  const akhir = Math.min(100, kesiapan + Math.round(jumlahBenar * 1.6));
  const tutup = () => { ubah({ latihan: { benar: jumlahBenar, total: soal.length, akhir } }); setSelesai(true); };

  return (
    <main className="ringkas min-h-dvh px-4 pb-10 pt-5">
      <header className="mx-auto flex min-h-14 max-w-[1028px] items-center justify-between gap-2 rounded-full bg-surface px-4 shadow-angkat sm:px-6">
        <Link href="/dashboard" className="flex min-h-12 items-center gap-2 text-kecil font-semibold text-primary">
          <X aria-hidden size={16} /><span className="sr-only sm:not-sr-only">Keluar latihan</span>
        </Link>
        <h1 className="text-center font-semibold">{judul}</h1>
        <p className="text-kecil text-muted">Soal {nomor + 1} dari {soal.length}</p>
      </header>

      <div className="mx-auto mt-6 max-w-[640px]">
        <div aria-hidden className="flex gap-1">
          {soal.map((_, i) => (
            <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${jawaban[i] !== undefined ? "bg-gold" : i === nomor ? "bg-primary" : "bg-navy-soft"}`} />
          ))}
        </div>

        <section className="kartu mt-6 space-y-4 p-5 shadow-angkat sm:p-6">
          <p className="text-kecil font-medium text-muted">Tingkat {s.tingkat} <span className="tag ml-2">Contoh</span></p>
          <h2 className="text-lg font-medium leading-normal">{s.tanya}</h2>
          <PilihanJawaban key={nomor} opsi={s.opsi} benar={s.benar} dipilih={dipilih}
            onPilih={(i) => setJawaban({ ...jawaban, [nomor]: i })} />
          <div aria-live="polite">
            {sudah && (
              <div className="space-y-2 rounded-xl bg-navy-soft p-4" {...gerak({ y: -10, lama: 250 })}>
                <p className={`flex items-center gap-2 font-semibold ${tepat ? "text-primary" : "text-danger"}`}>
                  {tepat ? <Check aria-hidden size={18} /> : <X aria-hidden size={18} />}{tepat ? "Benar" : "Belum tepat"}
                </p>
                <p className="leading-relaxed">{s.catatan?.[dipilih] ?? s.bahas}</p>
                {!tepat && <Link href={`/tutor?tanya=${encodeURIComponent(s.tanya)}`} target="_blank" className="flex min-h-11 w-fit items-center text-kecil font-semibold text-primary hover:underline">Tanya Tutor Olimpix tentang soal ini<span className="sr-only"> (tab baru)</span></Link>}
              </div>
            )}
          </div>
        </section>

        <div className="mt-6 flex justify-between gap-3">
          <button type="button" className="tombol-sekunder" disabled={nomor === 0} onClick={() => setNomor(nomor - 1)}>Sebelumnya</button>
          <button type="button" className="tombol-utama" disabled={!sudah}
            onClick={() => (terakhir ? tutup() : setNomor(nomor + 1))}>
            {terakhir ? "Lihat hasil" : "Soal Berikutnya"}
          </button>
        </div>
        <p className="mt-6 text-center text-kecil font-medium text-muted">Latihan ini tanpa batas waktu dan tidak memengaruhi skor tryout.</p>
      </div>

      <DialogSelesai buka={selesai} benar={jumlahBenar} total={soal.length} topik={judul.replace("Latihan ", "")} awal={kesiapan} akhir={akhir}
        onTutup={() => setSelesai(false)}
        onLihatSalah={() => { setNomor(soal.findIndex((x, i) => jawaban[i] !== x.benar)); setSelesai(false); }} />
    </main>
  );
}
