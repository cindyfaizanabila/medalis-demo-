"use client";

import { MessageCircle, Plus, Trash2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BurungApi, suruhBurung } from "@/components/ui/BurungApi";
import { Olimpix } from "@/components/ui/Olimpix";
import { LogoLomba } from "@/components/ui/LogoLomba";
import { KUOTA, pancinganGambar, pancinganUmum, pembuka, type Pesan } from "@/data/tutor";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { infoTarget } from "@/lib/target";
import { BelumAda } from "./BelumAda";
import { Judul } from "./Judul";
import { DaftarPesan, KotakTulis } from "./Percakapan";

const SIMPAN = 20; // percakapan terlama dihapus setelah ini

/** Tutor Olimpix untuk pertanyaan apa saja, tidak terikat pada satu lomba. Tutor per lomba ada di Tutor.tsx. */
export function TutorUmum() {
  const k = useKeadaan();
  const { obrolan, ubah, tanya, tambahTanya } = k;
  const [pilih, setPilih] = useState<number | null>(null);
  const [tulis, setTulis] = useState("");
  const [gambar, setGambar] = useState("");
  const [menunggu, setMenunggu] = useState<number | null>(null);
  const burung = useRef<HTMLIFrameElement>(null);
  const ini = obrolan.find((o) => o.id === pilih);
  const sisa = KUOTA - tanya, mengetik = menunggu !== null;

  useEffect(() => { const isi = new URLSearchParams(window.location.search).get("tanya"); if (isi) setTulis(isi.slice(0, 500)); }, []);
  useEffect(() => {
    if (menunggu === null) return;
    const j = setTimeout(() => {
      ubah({ obrolan: obrolan.map((o) => {
        if (o.id !== menunggu) return o;
        const ke = o.pesan.filter((p) => p.dari === "siswa").length - 1;
        const teks = o.pesan.at(-1)?.gambar ? pancinganGambar : (ke === 0 && pembuka.find((p) => p.tanya === o.pesan[0].teks)?.balas) || pancinganUmum[ke % pancinganUmum.length];
        return { ...o, pesan: [...o.pesan, { dari: "tutor", teks }] };
      }) });
      setMenunggu(null);
    }, 900);
    return () => clearTimeout(j);
  }, [menunggu, obrolan, ubah]);

  if (k.ujian) return <><Judul judul={<Olimpix />} /><BelumAda judul="Tutor nonaktif selama tryout" teks="Tryout Paket 2 masih berjalan. Tutor bisa dipakai lagi setelah jawabanmu dikumpulkan." href="/ujian" tombol="Lanjutkan Tryout" /></>;

  const kirim = (isi: string) => {
    const teks = isi.trim();
    if ((!teks && !gambar) || mengetik || sisa <= 0) return;
    const baru: Pesan = { dari: "siswa", teks, ...(gambar && { gambar }) }, id = ini?.id ?? Date.now();
    // Percakapan yang baru dipakai naik ke atas daftar.
    ubah({ obrolan: [{ id, judul: ini?.judul ?? (teks || "Pertanyaan bergambar"), pesan: [...(ini?.pesan ?? []), baru] }, ...obrolan.filter((o) => o.id !== id)].slice(0, SIMPAN) });
    tambahTanya();
    setPilih(id);
    setTulis("");
    setGambar("");
    setMenunggu(id);
    suruhBurung(burung.current, "api");
  };
  const buka = (id: number | null) => { setPilih(id); setTulis(""); setGambar(""); };
  const hapus = (id: number) => { ubah({ obrolan: obrolan.filter((o) => o.id !== id) }); if (menunggu === id) setMenunggu(null); if (pilih === id) buka(null); };

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[1fr_270px]">
      {ini ? (
        <section aria-label="Percakapan" className="kartu flex h-[max(420px,calc(100dvh-125px))] flex-col overflow-hidden shadow-angkat lg:h-[max(420px,calc(100dvh-60px))]" {...gerak({ y: 20, lama: 400 })}>
          <div className="latar-olimpix relative flex h-[104px] shrink-0 items-center overflow-hidden px-4 sm:px-5">
            <div className="relative z-10 min-w-0 max-w-[62%]"><h1 className="truncate text-lg font-bold">{ini.judul}</h1><p className="font-medium">{mengetik ? "Olimpix sedang berpikir…" : <Olimpix />}</p>
              <button type="button" onClick={() => buka(null)} className="flex min-h-8 items-center gap-1 text-sm font-semibold text-ink underline xl:hidden"><Plus aria-hidden size={14} />Percakapan baru</button></div>
            <BurungApi ref={burung} className="bottom-0 right-0 h-[118px] w-[150px] sm:w-[300px]" />
          </div>
          <DaftarPesan key={ini.id} pesan={ini.pesan} mengetik={menunggu === ini.id} />
          <div className="border-t border-line p-3 sm:p-4"><KotakTulis gambar={gambar} setGambar={setGambar} tulis={tulis} setTulis={setTulis} kirim={kirim} mengetik={mengetik} sisa={sisa} /></div>
        </section>
      ) : (
        <section aria-label="Mulai bertanya" className="mx-auto flex w-full max-w-[720px] flex-col justify-center xl:min-h-[calc(100dvh-60px)]">
          <div className="latar-olimpix relative mt-6 flex min-h-[150px] items-center rounded-3xl py-5 pl-[128px] pr-4 shadow-angkat sm:min-h-[170px] sm:pl-[210px] sm:pr-7" {...gerak({ y: 20, lama: 500 })}>
            <BurungApi rendah ref={burung} className="bottom-0 left-0 h-[165px] w-[132px] sm:left-2 sm:h-[230px] sm:w-[190px]" />
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-[26px] sm:text-[36px]"><Olimpix /></p>
              <h1 className="mt-1 text-lg font-semibold leading-snug [overflow-wrap:anywhere] sm:text-[22px]">Hai {k.nama}, mau belajar apa?</h1>
              <span className="tag mt-2.5 !bg-white/70">Contoh</span>
            </div>
          </div>
          <div className="mt-5" {...gerak({ y: 16, tunda: 170, lama: 450 })}><KotakTulis besar gambar={gambar} setGambar={setGambar} tulis={tulis} setTulis={setTulis} kirim={kirim} mengetik={mengetik} sisa={sisa} /></div>
          {sisa > 0 && (
            <ul aria-label="Contoh pertanyaan" className="mt-4 grid gap-3 sm:grid-cols-2">
              {pembuka.map((p, i) => (
                <li key={p.tanya} {...gerak({ y: 16, tunda: 240 + i * 60, lama: 450 })}>
                  <button type="button" onClick={() => kirim(p.tanya)} style={{ "--w": p.warna } as React.CSSProperties} className="kartu flex h-full w-full items-center gap-3 p-3 text-left transition-[border-color,box-shadow] duration-300 hover:border-[--w] hover:[box-shadow:0_6px_20px_color-mix(in_srgb,var(--w)_24%,transparent)]">
                    <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: p.warna }}><p.ikon size={20} /></span>
                    <span className="leading-snug"><span className="block text-kecil text-muted">{p.bidang}</span><strong className="font-semibold">{p.tanya}</strong></span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {k.target.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-kecil" {...gerak({ y: 12, tunda: 480, lama: 450 })}>
              <p className="text-muted max-sm:w-full max-sm:text-center">Mau membahas soal lomba?</p>
              {k.target.map((t) => { const i = infoTarget(t, k); return <Link key={t.slug} href="/tutor" onClick={() => ubah({ aktif: t.slug })} className="flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1.5 pr-4 font-semibold transition-colors hover:border-primary lg:min-h-9"><LogoLomba lomba={i.lomba} className="size-7 rounded-full" tanpaLogo={i.lomba.warna} />Tutor {i.nama}</Link>; })}
            </div>
          )}
        </section>
      )}

      <aside className="space-y-4 xl:sticky xl:top-5" {...gerak({ y: 20, tunda: 130, lama: 450 })}>
        <section className="kartu p-4 shadow-angkat">
          {ini && <button type="button" onClick={() => buka(null)} className="tombol-sekunder mb-4 w-full max-xl:hidden"><Plus aria-hidden size={16} />Percakapan baru</button>}
          <h2 className="text-base font-semibold">Percakapanmu</h2>
          {obrolan.length ? (
            <ul className="-mx-2 mt-2 max-h-[max(180px,calc(100dvh-420px))] space-y-0.5 overflow-y-auto [scrollbar-width:thin]">
              {obrolan.map((o) => (
                <li key={o.id} className={`group flex items-center rounded-xl ${o.id === pilih ? "bg-navy-soft" : "hover:bg-bg"}`}>
                  <button type="button" aria-current={o.id === pilih ? "true" : undefined} onClick={() => buka(o.id)} className={`flex min-h-11 min-w-0 flex-1 items-center gap-2.5 px-2.5 text-left text-kecil lg:min-h-9 ${o.id === pilih ? "font-semibold text-primary" : ""}`}><MessageCircle aria-hidden size={15} className="shrink-0 text-muted" /><span className="truncate">{o.judul}</span></button>
                  <button type="button" aria-label={`Hapus percakapan ${o.judul}`} onClick={() => hapus(o.id)} className="grid size-11 shrink-0 place-items-center text-muted transition-opacity hover:text-danger focus-visible:opacity-100 lg:size-9 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100"><Trash2 aria-hidden size={15} /></button>
                </li>
              ))}
            </ul>
          ) : <p className="mt-1.5 text-kecil text-muted">Pertanyaan yang kamu kirim tersimpan di sini.</p>}
        </section>
        <section className="kartu p-4 shadow-angkat">
          <h2 className="text-base font-semibold">Sisa pertanyaan hari ini</h2>
          <p className="mt-2"><strong className="text-[28px] leading-none">{sisa}</strong> <span className="text-muted">dari {KUOTA}</span></p>
          <p className="mt-2 text-kecil text-muted">Dipakai bersama dengan Tutor di halaman lomba. Premium mendapat 50 per hari.</p>
        </section>
      </aside>
    </div>
  );
}
