"use client";

import { ImagePlus, SendHorizontal, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { IkonTutor } from "@/components/ui/BurungApi";
import type { Pesan } from "@/data/tutor";
import { kecilkanGambar } from "@/lib/gambar";
import { gerak } from "@/lib/gerak";
import { FotoSiswa } from "./FotoSiswa";

/** Gelembung percakapan dengan tutor. Selalu tergulir ke pesan terbaru. */
export function DaftarPesan({ pesan, mengetik }: { pesan: Pesan[]; mengetik: boolean }) {
  const daftar = useRef<HTMLDivElement>(null);
  const keBawah = () => daftar.current?.scrollTo({ top: daftar.current.scrollHeight, behavior: "smooth" });
  useEffect(() => { keBawah(); }, [pesan.length, mengetik]);
  return (
    <div ref={daftar} role="log" tabIndex={0} aria-label="Pesan" className="flex-1 space-y-4 overflow-y-auto p-4 [scrollbar-width:thin] sm:p-5">
      {pesan.map((p, i) => (
        <div key={i} className={`flex items-end gap-2.5 ${p.dari === "siswa" ? "flex-row-reverse" : ""}`} {...gerak({ y: 10, lama: 250 })}>
          {p.dari === "siswa" ? <FotoSiswa className="size-8" /> : <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-gold-soft"><IkonTutor className="size-7" /></span>}
          <div className={`max-w-[min(520px,78%)] whitespace-pre-wrap rounded-2xl px-4 py-2.5 leading-relaxed [overflow-wrap:anywhere] ${p.dari === "siswa" ? "rounded-br-md bg-primary text-on-dark" : "rounded-bl-md bg-navy-soft"}`}><span className="sr-only">{p.dari === "siswa" ? "Kamu: " : "Tutor: "}</span>{p.gambar && <img src={p.gambar} alt="Gambar yang kamu kirim" onLoad={keBawah} className={`max-h-[260px] rounded-xl bg-white ${p.teks ? "mb-2" : "my-1"}`} />}{p.gambar === "" && <em className="block">Gambarnya tidak tersimpan.</em>}{p.teks}</div>
        </div>
      ))}
      {mengetik && <p className="pl-[42px] text-kecil text-muted">Tutor sedang mengetik…</p>}
    </div>
  );
}

type IsiKotak = {
  tulis: string; setTulis: (t: string) => void; kirim: (t: string) => void; mengetik: boolean; sisa: number; besar?: boolean;
  /** Kalau diisi, siswa bisa melampirkan satu gambar: lewat tombol, tempel, atau seret. */
  gambar?: string; setGambar?: (g: string) => void;
};

/** Kotak tulis pertanyaan. `besar` untuk layar pembuka. Kalau kuota habis, diganti ajakan Premium. */
export function KotakTulis({ tulis, setTulis, kirim, mengetik, sisa, besar, gambar = "", setGambar }: IsiKotak) {
  const berkas = useRef<HTMLInputElement>(null);
  const [galat, setGalat] = useState("");
  if (sisa <= 0) return <p className="py-2 text-center">Pertanyaanmu hari ini sudah habis. <Link href="/paket" className="font-semibold text-primary underline">Lihat Premium</Link></p>;

  const pasang = async (f?: File) => {
    if (!f || !setGambar) return;
    setGalat("");
    try { setGambar(await kecilkanGambar(f)); } catch { setGalat("Gambar ini tidak bisa dibuka. Coba pakai JPG atau PNG."); }
  };
  const isi = (
    <textarea aria-label="Tulis pertanyaan" rows={besar ? 2 : tulis.length > 70 ? 3 : 1} maxLength={500} value={tulis} placeholder={besar ? "Tanya pelajaran, cara belajar, atau lomba" : "Tulis pertanyaanmu"} onChange={(e) => setTulis(e.target.value)}
      onPaste={(e) => { const f = [...e.clipboardData.files].find((x) => x.type.startsWith("image/")); if (f && setGambar) { e.preventDefault(); pasang(f); } }}
      onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); kirim(tulis); } }}
      className={`resize-none text-base !outline-none placeholder:text-muted ${besar ? "block w-full bg-transparent px-2 pt-1.5" : "min-h-11 min-w-0 flex-1 rounded-[22px] border border-line bg-surface px-4 py-2.5 focus:border-primary"}`} />
  );
  const tombolGambar = setGambar && (
    <button type="button" aria-label="Tambah gambar" title="Tambah gambar" onClick={() => berkas.current?.click()} className={`flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-line font-semibold text-primary transition-colors hover:border-primary hover:bg-navy-soft ${besar ? "px-4 text-kecil" : "w-11"}`}><ImagePlus aria-hidden size={19} />{besar && "Gambar"}</button>
  );
  const tombolKirim = <button type="submit" aria-label="Kirim" disabled={(!tulis.trim() && !gambar) || mengetik} className="grid size-11 shrink-0 place-items-center rounded-full bg-gold text-ink transition-[filter] hover:brightness-95 disabled:opacity-50"><SendHorizontal aria-hidden size={18} /></button>;

  return (
    <form className={besar ? "rounded-3xl border border-line bg-surface p-3 shadow-angkat transition-colors focus-within:border-primary" : ""} onSubmit={(e) => { e.preventDefault(); kirim(tulis); }}
      onDragOver={setGambar && ((e) => e.preventDefault())} onDrop={setGambar && ((e) => { e.preventDefault(); pasang(e.dataTransfer.files[0]); })}>
      {setGambar && <input ref={berkas} type="file" accept="image/*" hidden onChange={(e) => { pasang(e.target.files?.[0]); e.target.value = ""; }} />}
      {gambar && setGambar && (
        <div className="relative mb-2 w-fit">
          <img src={gambar} alt="Gambar yang akan dikirim" className="h-24 max-w-[220px] rounded-xl border border-line bg-white object-contain" />
          <button type="button" aria-label="Hapus gambar" onClick={() => setGambar("")} className="absolute -right-3 -top-1 grid size-8 place-items-center rounded-full border border-line bg-surface text-ink shadow-angkat hover:text-danger"><X aria-hidden size={16} /></button>
        </div>
      )}
      {galat && <p role="alert" className="mb-2 px-2 text-kecil text-danger">{galat}</p>}
      {besar ? <>{isi}<div className="mt-1 flex items-center justify-between gap-2">{tombolGambar || <span />}{tombolKirim}</div></> : <div className="flex items-end gap-2">{tombolGambar}{isi}{tombolKirim}</div>}
    </form>
  );
}
