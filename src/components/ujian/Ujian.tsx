"use client";

import { Check, Clock, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { jawabanContoh, soalUjian } from "@/data/ujian";
import { useKeadaan, useSisaWaktu } from "@/lib/keadaan";

const jam = (d: number) => `${Math.floor(d / 60)}:${String(d % 60).padStart(2, "0")}`;
const BATAS_LANGGAR = 3;

/** Ruang ujian. Sengaja tanpa animasi: siswa sedang dikejar waktu. */
export function Ujian() {
  const k = useKeadaan();
  const router = useRouter();
  const sisa = useSisaWaktu();
  const [dialog, setDialog] = useState<"selesai" | "langgar" | null>(null);
  const terbaru = useRef(k);
  terbaru.current = k;

  // Setelah dikumpulkan (oleh siswa, waktu habis, atau pelanggaran ke-3), pindah ke hasil.
  useEffect(() => { if (k.siap && !k.ujian) router.replace(k.hasil ? "/hasil/2" : "/tryout"); }, [k.siap, k.ujian, k.hasil, router]);

  useEffect(() => {
    const pindah = () => {
      const { ujian, ubah, kumpulkan } = terbaru.current;
      if (!document.hidden || !ujian) return;
      const langgar = ujian.langgar + 1;
      if (langgar >= BATAS_LANGGAR) return kumpulkan();
      ubah({ ujian: { ...ujian, langgar } });
      setDialog("langgar");
    };
    document.addEventListener("visibilitychange", pindah);
    return () => document.removeEventListener("visibilitychange", pindah);
  }, []);

  const u = k.ujian;
  if (!u) return <main className="grid min-h-dvh place-items-center text-muted">Menyiapkan…</main>;
  const ganti = (isi: Partial<typeof u>) => k.ubah({ ujian: { ...u, ...isi } });
  const s = soalUjian[u.nomor];
  const ragu = u.ragu.includes(u.nomor);
  const dijawab = soalUjian.filter((_, i) => u.jawaban[i] !== undefined && !u.ragu.includes(i)).length;
  const kosong = soalUjian.filter((_, i) => u.jawaban[i] === undefined && !u.ragu.includes(i)).length;
  const kotak = (i: number) => (u.ragu.includes(i) ? "border-2 border-dashed border-gold-text bg-surface" : u.jawaban[i] !== undefined ? "bg-primary text-on-dark" : "border border-line bg-surface");

  return (
    <main className="ringkas min-h-dvh px-4 pb-10 pt-5">
      <header className="sticky top-3 z-20 mx-auto flex min-h-14 max-w-[1028px] flex-wrap items-center justify-between gap-x-3 rounded-[32px] bg-surface px-5 py-1.5 shadow-angkat sm:px-6">
        <p className="flex items-center gap-3"><strong className="font-semibold">OSN Matematika, Paket 2</strong><span className="hidden items-center gap-1.5 text-kecil text-muted sm:flex"><Check aria-hidden size={15} />Tersimpan</span></p>
        <p role="timer" aria-label="Sisa waktu" className={`flex items-center gap-2 text-lg font-bold tabular-nums ${sisa !== null && sisa < 300 ? "text-danger" : ""}`}><Clock aria-hidden size={18} className="text-primary" />{sisa === null ? "–" : jam(sisa)}</p>
        <div className="flex items-center gap-4"><Link href="/dashboard" className="flex min-h-11 items-center text-kecil font-semibold text-primary hover:underline">Simpan dan Keluar</Link><button type="button" className="tombol-sekunder !min-h-10 !px-5" onClick={() => setDialog("selesai")}>Selesai Ujian</button></div>
      </header>

      <div className="mx-auto mt-6 grid max-w-[1028px] items-start gap-6 lg:grid-cols-[1fr_300px]">
        <section className="kartu p-5 shadow-angkat sm:p-6">
          <p className="text-kecil text-muted">Soal {u.nomor + 1} dari {soalUjian.length} <span className="tag ml-2">Contoh</span></p>
          <h1 className="mt-4 text-lg font-medium leading-normal">{s.tanya}</h1>
          <ul className="mt-5 space-y-2.5">
            {s.opsi.map((o, i) => {
              const pilih = u.jawaban[u.nomor] === i;
              return (
                <li key={o}><button type="button" aria-pressed={pilih} onClick={() => ganti({ jawaban: { ...u.jawaban, [u.nomor]: i } })}
                  className={`flex min-h-[50px] w-full items-center gap-3 rounded-xl border-2 px-3 text-left transition-colors duration-100 ${pilih ? "border-primary bg-navy-soft" : "border-line hover:border-primary"}`}>
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full text-kecil font-bold ${pilih ? "bg-primary text-on-dark" : "bg-navy-soft text-primary"}`}>{"ABCD"[i]}</span>{o}</button></li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-line pt-4">
            <button type="button" className="tombol-sekunder" disabled={u.nomor === 0} onClick={() => ganti({ nomor: u.nomor - 1 })}>Sebelumnya</button>
            <button type="button" className="tombol-sekunder" aria-pressed={ragu} onClick={() => ganti({ ragu: ragu ? u.ragu.filter((r) => r !== u.nomor) : [...u.ragu, u.nomor] })}>{ragu ? "Batal ragu-ragu" : "Tandai ragu-ragu"}</button>
            <button type="button" className="tombol-sekunder" disabled={u.nomor === soalUjian.length - 1} onClick={() => ganti({ nomor: u.nomor + 1 })}>Berikutnya</button>
          </div>
        </section>
        <aside className="kartu p-5 shadow-angkat">
          <h2 className="text-lg font-semibold">Nomor soal</h2>
          <ol className="mt-4 grid grid-cols-5 gap-2.5">
            {soalUjian.map((_, i) => <li key={i}><button type="button" aria-label={`Soal ${i + 1}, ${u.ragu.includes(i) ? "ragu-ragu" : u.jawaban[i] !== undefined ? "dijawab" : "belum dijawab"}`} aria-current={i === u.nomor ? "true" : undefined} onClick={() => ganti({ nomor: i })}
              className={`grid h-11 w-full place-items-center rounded-xl text-kecil font-semibold ${kotak(i)} ${i === u.nomor ? "outline outline-[3px] outline-offset-2 outline-primary" : ""}`}>{i + 1}</button></li>)}
          </ol>
          <ul className="mt-5 space-y-2 border-t border-line pt-4 text-kecil text-muted">
            {[["bg-primary", "Dijawab"], ["border-2 border-dashed border-gold-text", "Ragu-ragu"], ["border border-line", "Belum dijawab"]].map(([g, n]) => <li key={n} className="flex items-center gap-2.5"><span aria-hidden className={`size-5 rounded-md ${g}`} />{n}</li>)}
          </ul>
          <button type="button" className="mt-4 min-h-11 text-left text-kecil font-semibold text-primary underline" onClick={() => ganti({ jawaban: jawabanContoh, ragu: [6], nomor: 11 })}>Isi jawaban contoh (untuk demo)</button>
        </aside>
      </div>

      <Dialog buka={dialog === "selesai"} onTutup={() => setDialog(null)} judulId="judul-kumpul" className="!w-[min(480px,92vw)]">
        <div className="p-6">
          <h2 id="judul-kumpul" className="text-[22px] font-bold leading-tight">Kumpulkan tryout sekarang?</h2>
          <dl className="mt-5 grid grid-cols-3 gap-3 text-center">{[[dijawab, "Dijawab"], [u.ragu.length, "Ragu-ragu"], [kosong, "Kosong"]].map(([a, b]) => <div key={b} className="flex flex-col-reverse rounded-xl bg-navy-soft p-4"><dt className="text-kecil text-muted">{b}</dt><dd className="text-[22px] font-bold leading-tight">{a}</dd></div>)}</dl>
          <p className="mt-4 text-muted">Sisa waktu {Math.ceil((sisa ?? 0) / 60)} menit. Setelah dikumpulkan, jawaban tidak bisa diubah.</p>
          <div className="mt-6 flex flex-wrap justify-end gap-3"><button type="button" className="tombol-sekunder" onClick={() => setDialog(null)}>Kembali ke Soal</button><button type="button" className="tombol-utama" onClick={k.kumpulkan}>Kumpulkan</button></div>
        </div>
      </Dialog>
      <Dialog buka={dialog === "langgar"} onTutup={() => setDialog(null)} judulId="judul-langgar" className="!w-[min(480px,92vw)]">
        <div className="p-6 text-center">
          <TriangleAlert aria-hidden size={40} className="mx-auto text-danger" />
          <h2 id="judul-langgar" className="mt-3 text-[22px] font-bold leading-tight">Kamu meninggalkan halaman ujian</h2>
          <p className="mt-3 text-muted">Peringatan {u.langgar} dari {BATAS_LANGGAR}. Pada pelanggaran ke-{BATAS_LANGGAR}, ujianmu langsung dikumpulkan.</p>
          <div aria-hidden className="mt-5 flex gap-2">{[1, 2, 3].map((n) => <span key={n} className={`h-1.5 flex-1 rounded-full ${n <= u.langgar ? "bg-danger" : "bg-line"}`} />)}</div>
          <button type="button" className="tombol-utama mt-6 w-full" onClick={() => setDialog(null)}>Saya Mengerti, Lanjutkan</button>
        </div>
      </Dialog>
    </main>
  );
}
