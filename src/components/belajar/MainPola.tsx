"use client";

import { Volume2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { polaSoal, type Bentuk } from "@/data/belajar";
import { gerak } from "@/lib/gerak";

const TANYA = "Gambar apa berikutnya?";
const Gambar = ({ b, besar }: { b: Bentuk; besar?: boolean }) => <img src={`/assets/tk-${b}.svg`} alt={b} className={besar ? "w-[60%]" : "w-[58%]"} />;

/** Tanpa timer, tanpa skor, dan tanpa kata "salah". */
export function MainPola({ gayaBar, onKeluar, onSelesai }: { gayaBar: string; onKeluar: () => void; onSelesai: () => void }) {
  const [nomor, setNomor] = useState(0);
  const [pilih, setPilih] = useState<Bentuk | null>(null);
  const [coba, setCoba] = useState(0);
  const s = polaSoal[nomor];
  const cocok = pilih === s.jawab;
  const ucap = (teks: string) => {
    if (!("speechSynthesis" in window)) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = "id-ID";
    u.rate = 0.9;
    speechSynthesis.speak(u);
  };
  useEffect(() => () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); }, []);
  const tekan = (b: Bentuk) => { if (cocok) return; setPilih(b); setCoba(coba + 1); };
  const lanjut = () => { if (nomor === polaSoal.length - 1) onSelesai(); else { setNomor(nomor + 1); setPilih(null); } };

  return (
    <main className="flex min-h-dvh flex-col bg-navy-soft px-4 py-5">
      <header className={`${gayaBar} w-full`}>
        <button type="button" aria-label="Keluar dari permainan" onClick={onKeluar} className="grid size-16 place-items-center rounded-full bg-navy-soft text-primary"><X size={28} /></button>
        <p role="img" aria-label={`Soal ${nomor + 1} dari ${polaSoal.length}`} className="flex gap-3">
          {polaSoal.map((_, i) => <span key={i} className={`size-6 rounded-full border-2 transition-colors duration-300 ${i < nomor || (i === nomor && cocok) ? "border-gold bg-gold" : i === nomor ? "border-primary bg-primary" : "border-line bg-surface"}`} />)}
        </p>
        <button type="button" aria-label="Bacakan perintah" onClick={() => ucap(TANYA)} className="grid size-16 place-items-center rounded-full bg-primary text-on-dark"><Volume2 size={28} /></button>
      </header>
      <div key={nomor} className="flex-1 pt-14 text-center">
        <h1 className="text-[32px] font-bold sm:text-[40px]" {...gerak({ y: 20 })}>{TANYA}</h1>
        <ul aria-label="Pola" className="mx-auto mt-9 flex max-w-[780px] justify-center gap-2 sm:gap-6">
          {s.deret.map((b, i) => <li key={i} className="grid aspect-square w-[136px] place-items-center rounded-2xl bg-surface shadow-angkat sm:rounded-3xl" {...gerak({ s: 0.3, tunda: 100 + i * 110, pegas: true })}><Gambar b={b} /></li>)}
          <li className={`grid aspect-square w-[136px] place-items-center rounded-2xl sm:rounded-3xl ${cocok ? "bg-surface shadow-angkat" : "border-[3px] border-dashed border-primary"}`} {...gerak({ s: 0.3, tunda: 540, pegas: true })}>
            {cocok ? <span className="grid w-full place-items-center" {...gerak({ s: 0, r: -90, lama: 800, pegas: true })}><Gambar b={s.jawab} /></span> : <span className="sr-only">Kosong, pilih gambarnya</span>}
          </li>
        </ul>
        <ul aria-label="Pilihan" className="mx-auto mt-14 flex max-w-[610px] justify-center gap-4 sm:gap-10">
          {s.pilihan.map((b, i) => (
            <li key={b} className="w-[176px]" {...gerak({ y: 40, tunda: 650 + i * 100, pegas: true })}>
              <button key={pilih === b ? coba : "diam"} type="button" aria-label={`Pilih ${b}`} aria-disabled={cocok} onClick={() => tekan(b)}
                className={`grid aspect-square w-full place-items-center rounded-3xl border-[6px] bg-surface shadow-angkat transition-transform duration-150 ${cocok && pilih === b ? "border-gold" : "border-surface hover:scale-105"} ${pilih === b && !cocok ? "goyang" : ""}`}><Gambar b={b} besar /></button>
            </li>
          ))}
        </ul>
      </div>
      <div aria-live="polite" className="mx-auto w-full max-w-[1200px]">
        {pilih && (
          <div key={cocok ? "cocok" : "coba"} className="mt-8 flex min-h-[104px] flex-wrap items-center justify-between gap-4 rounded-3xl bg-surface px-6 py-5 shadow-angkat sm:px-10" {...gerak({ y: 60, lama: 500 })}>
            <p className="text-xl font-bold sm:text-2xl">{cocok ? "Hebat, polanya cocok!" : "Lihat polanya lagi, lalu coba gambar lain."}</p>
            {cocok && <button type="button" autoFocus onClick={lanjut} className="tombol-utama !min-h-16 !px-12 !text-xl">Lanjut</button>}
          </div>
        )}
      </div>
    </main>
  );
}
