"use client";

import { Check, ChevronDown, Minus, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { Segera } from "@/components/ui/Segera";
import { jawabanPaket1, nilai, soalUjian } from "@/data/ujian";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { BarisTopik } from "./BarisTopik";
import { BelumAda } from "./BelumAda";
import { Judul } from "./Judul";

const huruf = (i: number) => "ABCD"[i];

export function HasilTryout({ paket }: { paket: "1" | "2" }) {
  const k = useKeadaan();
  const [saring, setSaring] = useState("semua");
  const data = paket === "1" ? { jawaban: jawabanPaket1, ragu: [] as number[] } : k.hasil;
  if (!data) return k.siap ? <><Judul judul="Hasil Tryout Paket 2" /><BelumAda judul="Belum ada hasil" teks="Kerjakan dan kumpulkan Tryout Paket 2 dulu, lalu skornya muncul di sini." href="/tryout" tombol="Buka Tryout" /></> : null;

  const n = nilai(data.jawaban);
  const selisih = n.skor - nilai(jawabanPaket1).skor;
  const naik = paket === "2" && selisih > 0;
  const status = soalUjian.map((s, i) => (data.jawaban[i] === undefined ? "kosong" : data.jawaban[i] === s.benar ? "benar" : "salah"));
  const urutan = { salah: 0, kosong: 1, benar: 2 };
  const daftar = soalUjian.map((_, i) => i)
    .filter((i) => saring === "semua" || (saring === "ragu" ? data.ragu.includes(i) : status[i] === saring))
    .sort((a, b) => urutan[status[a]] - urutan[status[b]] || a - b);

  return (
    <>
      <div>
        <Link href="/tryout" className="inline-flex min-h-8 items-center text-kecil font-semibold text-primary hover:underline">Kembali ke Tryout</Link>
        <Judul judul={`Hasil Tryout Paket ${paket}`} />
      </div>
      <section className="relative !mt-6 flex flex-wrap items-center gap-x-24 gap-y-6 overflow-hidden rounded-3xl bg-gradient-to-br from-dark via-primary to-biru p-6 text-on-dark md:min-h-[160px] md:px-8" {...gerak({ y: 24, tunda: 60, lama: 500 })}>
        <div {...gerak({ y: 16, tunda: 200 })}>
          <p className="flex items-baseline gap-3"><strong className="text-5xl leading-none text-gold md:text-6xl">{n.skor}</strong><span className="text-lg text-on-dark-muted">dari 100</span></p>
          {paket === "2" && <p className="mt-2 font-semibold">{naik ? `Naik ${selisih} dari Paket 1` : selisih < 0 ? `Turun ${-selisih} dari Paket 1` : "Sama dengan Paket 1"}</p>}
        </div>
        <dl className="flex gap-10">
          {[[n.benar, "Benar"], [n.salah, "Salah"], [n.kosong, "Kosong"]].map(([a, b], i) => <div key={b} className="flex flex-col-reverse" {...gerak({ y: 16, tunda: 280 + i * 80 })}><dt className="text-kecil text-on-dark-muted">{b}</dt><dd className="text-[22px] font-bold">{a}</dd></div>)}
        </dl>
        {naik && <img src="/assets/medali-selesai.svg" alt="" width={104} className="absolute right-10 hidden xl:block" {...gerak({ s: 0.2, r: -30, tunda: 450, lama: 1000, pegas: true })} />}
      </section>
      <div className="!mt-6 grid gap-4 xl:grid-cols-2">
        <section className="kartu p-5 shadow-angkat" {...gerak({ y: 24, tunda: 130, lama: 500 })}>
          <h2 className="text-lg font-semibold">Diagnosis per topik</h2>
          <ul className="mt-2">{n.topik.map((t) => <BarisTopik key={t.nama} nama={t.nama} persen={Math.round((t.benar / t.total) * 100)} kanan={`${t.benar} dari ${t.total}`} terlemah={t.nama === n.terlemah} />)}</ul>
        </section>
        <section className="flex flex-col items-start rounded-2xl bg-navy-soft p-5" {...gerak({ y: 24, tunda: 200, lama: 500 })}>
          <h2 className="text-lg font-semibold">Langkah berikutnya</h2>
          <p className="mt-3">{n.terlemah} masih jadi topik terlemahmu.</p>
          {/* Contoh soal latihan baru ada untuk Kombinatorika. */}
          <Link href={n.terlemah === "Kombinatorika" ? "/latihan/kombinatorika" : "/materi"} className="tombol-utama mt-4">{n.terlemah === "Kombinatorika" ? "Latih Kombinatorika" : `Buka Materi ${n.terlemah}`}</Link>
          <Segera className="mt-2 min-h-11 text-kecil font-semibold text-primary hover:underline">Tanya Tutor tentang hasil ini</Segera>
        </section>
      </div>
      <section>
        <h2 className="text-lg font-semibold">Pembahasan</h2>
        <PilPilihan label="Saring pembahasan" className="mt-4" dipilih={saring} onPilih={setSaring}
          pilihan={[{ nilai: "semua", teks: `Semua ${soalUjian.length}` }, { nilai: "salah", teks: `Salah ${n.salah}` }, { nilai: "kosong", teks: `Kosong ${n.kosong}` }, { nilai: "ragu", teks: `Ragu-ragu ${data.ragu.length}` }]} />
        <div className="mt-4 space-y-3">
          {daftar.map((i, urut) => {
            const s = soalUjian[i], st = status[i];
            return (
              <details key={`${saring}-${i}`} open={urut === 0} className="kartu group shadow-angkat">
                <summary className="flex cursor-pointer list-none items-center gap-3 rounded-2xl px-5 py-4 hover:bg-bg [&::-webkit-details-marker]:hidden">
                  <span className="flex-1"><strong className="font-semibold">Soal {i + 1}, {s.topik}</strong>
                    <span className={`mt-1 flex items-center gap-1.5 text-kecil ${st === "salah" ? "text-danger" : st === "benar" ? "text-primary" : "text-muted"}`}>
                      {st === "salah" ? <X aria-hidden size={15} /> : st === "benar" ? <Check aria-hidden size={15} /> : <Minus aria-hidden size={15} />}
                      {st === "kosong" ? `Tidak dijawab, benar ${huruf(s.benar)}` : st === "benar" ? `Jawabanmu ${huruf(s.benar)}, benar` : `Jawabanmu ${huruf(data.jawaban[i])}, benar ${huruf(s.benar)}`}
                    </span>
                  </span>
                  <ChevronDown aria-hidden size={18} className="transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="space-y-2 px-5 pb-5"><p className="font-medium">{s.tanya}</p><p className="text-muted">{huruf(s.benar)}. {s.opsi[s.benar]}</p><p>{s.bahas}</p></div>
              </details>
            );
          })}
          {!daftar.length && <p className="text-muted">Tidak ada soal di bagian ini.</p>}
        </div>
      </section>
    </>
  );
}
