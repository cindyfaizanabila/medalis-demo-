"use client";

import { SendHorizontal } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { IkonTutor } from "@/components/ui/BurungApi";
import type { Pesan } from "@/data/tutor";
import { gerak } from "@/lib/gerak";
import { FotoSiswa } from "./FotoSiswa";

/** Gelembung percakapan dengan tutor. Selalu tergulir ke pesan terbaru. */
export function DaftarPesan({ pesan, mengetik }: { pesan: Pesan[]; mengetik: boolean }) {
  const daftar = useRef<HTMLDivElement>(null);
  useEffect(() => { daftar.current?.scrollTo({ top: daftar.current.scrollHeight, behavior: "smooth" }); }, [pesan.length, mengetik]);
  return (
    <div ref={daftar} role="log" tabIndex={0} aria-label="Pesan" className="flex-1 space-y-4 overflow-y-auto p-4 [scrollbar-width:thin] sm:p-5">
      {pesan.map((p, i) => (
        <div key={i} className={`flex items-end gap-2.5 ${p.dari === "siswa" ? "flex-row-reverse" : ""}`} {...gerak({ y: 10, lama: 250 })}>
          {p.dari === "siswa" ? <FotoSiswa className="size-8" /> : <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-soft"><IkonTutor className="size-7" /></span>}
          <p className={`max-w-[min(520px,78%)] whitespace-pre-wrap rounded-2xl px-4 py-2.5 leading-relaxed [overflow-wrap:anywhere] ${p.dari === "siswa" ? "rounded-br-md bg-primary text-on-dark" : "rounded-bl-md bg-navy-soft"}`}><span className="sr-only">{p.dari === "siswa" ? "Kamu: " : "Tutor: "}</span>{p.teks}</p>
        </div>
      ))}
      {mengetik && <p className="pl-[42px] text-kecil text-muted">Tutor sedang mengetik…</p>}
    </div>
  );
}

/** Kotak tulis pertanyaan. `besar` untuk layar pembuka. Kalau kuota habis, diganti ajakan Premium. */
export function KotakTulis({ tulis, setTulis, kirim, mengetik, sisa, besar }: { tulis: string; setTulis: (t: string) => void; kirim: (t: string) => void; mengetik: boolean; sisa: number; besar?: boolean }) {
  if (sisa <= 0) return <p className="py-2 text-center">Pertanyaanmu hari ini sudah habis. <Link href="/paket" className="font-semibold text-primary underline">Lihat Premium</Link></p>;
  return (
    <form className={besar ? "relative" : "flex items-end gap-2"} onSubmit={(e) => { e.preventDefault(); kirim(tulis); }}>
      <textarea aria-label="Tulis pertanyaan" rows={besar ? 3 : tulis.length > 70 ? 3 : 1} maxLength={500} value={tulis} placeholder={besar ? "Tanya pelajaran, cara belajar, atau lomba" : "Tulis pertanyaanmu"} onChange={(e) => setTulis(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); kirim(tulis); } }}
        className={`resize-none border border-line bg-surface text-base !outline-none placeholder:text-muted focus:border-primary ${besar ? "block w-full rounded-3xl py-4 pl-5 pr-16 shadow-angkat transition-colors" : "min-h-11 flex-1 rounded-[22px] px-4 py-2.5"}`} />
      <button type="submit" aria-label="Kirim" disabled={!tulis.trim() || mengetik} className={`grid size-11 shrink-0 place-items-center rounded-full bg-gold text-ink transition-[filter] hover:brightness-95 disabled:opacity-50 ${besar ? "absolute bottom-3 right-3" : ""}`}><SendHorizontal aria-hidden size={18} /></button>
    </form>
  );
}
