"use client";

import { Plus, Volume2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BurungApi, suruhBurung } from "@/components/ui/BurungApi";
import type { Soal } from "@/data/anak";
import { gerak } from "@/lib/gerak";
import { IsiKeping, teksKeping } from "./GambarSoal";

const ucap = (teks: string) => {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(teks);
  u.lang = "id-ID";
  u.rate = 0.9;
  speechSynthesis.speak(u);
};
const pujian = ["Hebat!", "Pintar!", "Betul!", "Keren!", "Mantap!"];

/** Satu level: soal dibacakan, tanpa batas waktu dan tanpa kata "salah". `onSelesai` menerima 1 sampai 3 bintang. */
export function MainLevel({ nama, soal, onKeluar, onSelesai }: { nama: string; soal: Soal[]; onKeluar: () => void; onSelesai: (bintang: number) => void }) {
  const [nomor, setNomor] = useState(0);
  const [pilih, setPilih] = useState<number | null>(null);
  const [meleset, setMeleset] = useState(0);
  const burung = useRef<HTMLIFrameElement>(null);
  const s = soal[nomor];
  const cocok = pilih === s.benar;

  useEffect(() => { ucap(s.tanya); }, [s]);
  useEffect(() => () => { if ("speechSynthesis" in window) speechSynthesis.cancel(); }, []);
  const tekan = (i: number) => {
    if (cocok) return;
    setPilih(i);
    if (i === s.benar) { suruhBurung(burung.current, nomor % 2 ? "terbang" : "dadah"); ucap(pujian[nomor % pujian.length]); }
    else { setMeleset(meleset + 1); ucap("Coba lihat lagi, ya."); }
  };
  const lanjut = () => { if (nomor === soal.length - 1) onSelesai(meleset === 0 ? 3 : meleset <= 2 ? 2 : 1); else { setNomor(nomor + 1); setPilih(null); } };
  const dua = s.pilihan.length === 2;

  return (
    <main className="langit relative flex min-h-dvh flex-col overflow-hidden px-4 pb-[150px] pt-4 text-[#23324f]">
      <header className="mx-auto flex w-full max-w-[860px] items-center justify-between gap-3">
        <button type="button" aria-label="Kembali ke peta" onClick={onKeluar} className="tombol-kayu size-14 sm:size-16"><X aria-hidden size={28} strokeWidth={3} /></button>
        <p role="img" aria-label={`Soal ${nomor + 1} dari ${soal.length}`} className="flex h-6 flex-1 gap-1.5 rounded-full bg-white/70 p-1.5">{soal.map((_, i) => <span key={i} className={`flex-1 rounded-full transition-colors duration-300 ${i < nomor || (i === nomor && cocok) ? "bg-[#f5b417]" : i === nomor ? "bg-[#fbdf94]" : "bg-[#d5e8f2]"}`} />)}</p>
        <button type="button" aria-label="Bacakan soal" onClick={() => ucap(s.tanya)} className="tombol-kayu size-14 sm:size-16"><Volume2 aria-hidden size={28} strokeWidth={2.6} /></button>
      </header>

      <div key={nomor} className="mx-auto flex w-full max-w-[860px] flex-1 flex-col items-center justify-center gap-5 py-5 sm:gap-[min(28px,3.2dvh)]">
        <h1 className="text-center text-[26px] font-bold leading-tight sm:text-[36px]" {...gerak({ y: 16 })}><span className="sr-only">{nama}. </span>{s.tanya}</h1>
        {s.atas.length > 0 && (
          <ul aria-label="Soal" className="flex w-full max-w-[min(640px,80dvh)] flex-wrap items-center justify-center gap-2 rounded-[28px] bg-white p-4 [box-shadow:0_8px_0_rgba(35,50,79,.1)] sm:gap-4 sm:p-6">
            {s.atas.map((k, i) => (
              <li key={i} className="contents">
                {s.tambah && i > 0 && <Plus aria-label="ditambah" size={36} strokeWidth={4} className="shrink-0 text-[#ef7a3d]" />}
                <span role="img" aria-label={teksKeping(k)} className={`grid place-items-center ${k.n ? (s.tambah ? "w-[36%]" : `w-full ${k.n > 4 ? "max-w-[min(340px,34dvh)]" : "max-w-[min(340px,25dvh)]"}`) : k.angka !== undefined ? "min-w-[80px]" : "w-[13%]"}`} {...gerak({ s: 0.3, tunda: 80 + i * 80, pegas: true })}><IsiKeping k={k} /></span>
              </li>
            ))}
            {s.kosong && <li className="grid aspect-square w-[13%] place-items-center rounded-2xl border-[3px] border-dashed border-[#3f8fd6] text-2xl font-bold text-[#2a66a3]">{cocok ? <span className="grid w-full place-items-center" {...gerak({ s: 0, r: -90, pegas: true })}><IsiKeping k={s.pilihan[s.benar]} /></span> : "?"}</li>}
          </ul>
        )}
        <ul aria-label="Pilihan" className={`grid w-full gap-3 sm:gap-5 ${dua ? "max-w-[min(560px,72dvh)] grid-cols-2" : s.pilihan.length === 4 ? "max-w-[min(440px,54dvh)] grid-cols-2" : "max-w-[min(600px,60dvh)] grid-cols-3"}`}>
          {s.pilihan.map((k, i) => {
            const ini = pilih === i;
            return (
              <li key={i} {...gerak({ y: 30, tunda: 250 + i * 90, pegas: true })}>
                <button key={ini ? meleset : "diam"} type="button" aria-label={`Pilih ${teksKeping(k)}`} aria-disabled={cocok} onClick={() => tekan(i)}
                  className={`grid w-full place-items-center rounded-[28px] border-[5px] bg-white p-2 [box-shadow:0_8px_0_rgba(35,50,79,.14)] transition-[scale,border-color,opacity] duration-150 active:scale-95 ${s.pilihan.length === 4 ? "aspect-[5/4]" : "aspect-square"} ${cocok ? (ini ? "border-[#f5b417]" : "border-white opacity-50") : `border-white hover:border-[#9ed8f2] ${ini ? "goyang" : ""}`}`}><IsiKeping k={k} /></button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rumput fixed inset-x-0 bottom-0 z-10 h-[130px]">
        <BurungApi rendah ref={burung} className="-right-2 bottom-2 h-[265px] w-[220px] sm:right-0 sm:h-[330px] sm:w-[275px] lg:right-[2vw] lg:h-[min(440px,54dvh)] lg:w-[min(365px,45dvh)]" />
        <div className="relative mx-auto flex h-full max-w-[860px] items-center px-4">
          <div aria-live="polite" className="relative mr-[125px] flex flex-1 items-center gap-3 sm:mr-[190px] lg:mr-[130px]">
            {pilih !== null && !cocok && <p key={meleset} className="flex-1 rounded-2xl bg-white px-4 py-3 text-base font-semibold" {...gerak({ s: 0.9, lama: 250 })}>Coba lihat lagi, ya.</p>}
            {cocok && <><p className="flex-1 text-xl font-bold text-white max-sm:hidden [text-shadow:0_2px_0_rgba(20,70,30,.5)] sm:text-2xl">{pujian[nomor % pujian.length]}</p><button type="button" autoFocus onClick={lanjut} className="tombol-utama !min-h-14 !px-8 !text-lg sm:!min-h-16 sm:!px-12 sm:!text-xl">Lanjut</button></>}
          </div>
        </div>
      </div>
    </main>
  );
}
