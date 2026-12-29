"use client";

import { Lock, Play, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BurungApi, suruhBurung } from "@/components/ui/BurungApi";
import { Dialog } from "@/components/ui/Dialog";
import { buatSoal, cariLombaAnak, levelSekarang, tingkatAnak, totalBintang, type Soal } from "@/data/anak";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { GambarPeta, letakLevel } from "./GambarPeta";
import { MainLevel } from "./MainLevel";
import { DialogKunci } from "./PapanKode";

type Layar = { jenis: "peta" } | { jenis: "main"; nomor: number; soal: Soal[] } | { jenis: "hasil"; nomor: number; bintang: number };
const Bintang = ({ n, ukuran }: { n: number; ukuran: string }) => <span role="img" aria-label={`${n} dari 3 bintang`} className="flex justify-center">{[1, 2, 3].map((i) => <Star key={i} aria-hidden className={`${ukuran} ${i <= n ? "fill-[#ffc62e] text-[#d98d0b]" : "fill-white/70 text-[#a9b4bd]"}`} strokeWidth={2.2} />)}</span>;

/** Peta lomba anak. Selama Mode Anak menyala, keluarnya hanya lewat kode Bunda. */
export function ModeAnak() {
  const k = useKeadaan();
  const router = useRouter();
  const [layar, setLayar] = useState<Layar>({ jenis: "peta" });
  const [dialog, setDialog] = useState<"kunci" | "hadiah" | null>(null);
  const burung = useRef<HTMLIFrameElement>(null);
  const kini = useRef<HTMLLIElement>(null);
  const l = cariLombaAnak(k.lombaAnak), bintang = k.bintangAnak[l.slug] ?? [], sekarang = levelSekarang(l, bintang);
  const keKini = (behavior: ScrollBehavior) => kini.current?.scrollIntoView({ block: "center", behavior });

  useEffect(() => { if (layar.jenis === "peta") keKini("instant"); }, [layar.jenis, k.siap, sekarang]);
  const keluar = () => {
    k.ubah({ modeAnak: false });
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    router.push("/dashboard");
  };
  const main = (nomor: number) => { window.scrollTo({ top: 0, behavior: "instant" }); setLayar({ jenis: "main", nomor, soal: buatSoal(l, nomor, tingkatAnak(k.kelas)) }); };
  const selesai = (nomor: number, n: number) => {
    const baru = l.level.map((_, i) => (i === nomor ? Math.max(n, bintang[i] ?? 0) : bintang[i] ?? 0));
    k.ubah({ bintangAnak: { ...k.bintangAnak, [l.slug]: baru } });
    setLayar({ jenis: "hasil", nomor, bintang: n });
  };

  if (layar.jenis === "main") return <MainLevel nama={l.level[layar.nomor].nama} soal={layar.soal} onKeluar={() => setLayar({ jenis: "peta" })} onSelesai={(n) => selesai(layar.nomor, n)} />;
  if (layar.jenis === "hasil") {
    const v = l.level[layar.nomor], lagi = layar.nomor < l.level.length - 1;
    return (
      <main className="langit relative grid min-h-dvh place-items-center overflow-hidden p-6 text-center text-[#23324f]">
        <div className="rumput absolute inset-x-0 bottom-0 h-[26dvh]" />
        <div className="relative w-full max-w-[460px] rounded-[36px] bg-white px-6 pb-8 pt-24 [box-shadow:0_12px_0_rgba(35,50,79,.14)]" {...gerak({ y: 40, s: 0.9, pegas: true })}>
          <img src={`/assets/anak-${v.ikon}.webp`} alt="" width={170} height={170} className="absolute -top-[84px] left-1/2 -ml-[85px]" {...gerak({ s: 0, r: -30, tunda: 250, lama: 900, pegas: true })} />
          <div {...gerak({ s: 0.3, tunda: 450, lama: 900, pegas: true })}><Bintang n={layar.bintang} ukuran="size-16 sm:size-20" /></div>
          <h1 className="mt-4 text-[26px] font-bold leading-tight sm:text-[32px]">{lagi ? `${v.nama} selesai!` : "Kamu juara!"}</h1>
          <p className="mt-2 text-lg">{lagi ? `Pintar, ${k.namaAnak}! Jalan ke ${l.level[layar.nomor + 1].nama} terbuka.` : `Semua level ${l.nama} sudah selesai.`}</p>
          <button type="button" autoFocus onClick={() => setLayar({ jenis: "peta" })} className="tombol-utama mt-6 !min-h-16 w-full !text-xl">Ke Peta</button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-dvh overflow-x-clip bg-[#2f9fd0] text-[#23324f]">
      <h1 className="sr-only">Peta {l.nama}</h1>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between p-3 sm:p-4 [&>*]:pointer-events-auto">
        <p className="flex items-center gap-2 rounded-full bg-white/90 py-1 pl-1 pr-5 [box-shadow:0_4px_0_rgba(35,50,79,.15)]"><img src="/assets/anak-anak.webp" alt="" className="size-12 sm:size-14" /><span className="leading-tight"><strong className="block text-base sm:text-lg">Hai, {k.namaAnak}!</strong><span className="text-sm">{l.nama.replace("Lomba ", "")}</span></span></p>
        <p className="flex min-h-14 items-center gap-2 rounded-full bg-white/90 px-4 text-xl font-bold [box-shadow:0_4px_0_rgba(35,50,79,.15)]"><Star aria-label="Bintang terkumpul" size={28} className="fill-[#ffc62e] text-[#d98d0b]" />{totalBintang(bintang)}</p>
      </header>

      <div className="peta-anak">
        <GambarPeta peta={l.peta} />
        <ol className="contents">
          {l.level.map((v, i) => {
            const { tegak, lebar } = letakLevel[l.peta][i], n = bintang[i] ?? 0, buka = i <= sekarang, ini = i === sekarang;
            return (
              <li key={v.nama} ref={ini ? kini : undefined} className={`letak-level w-[calc(24*var(--u))] text-center ${ini ? "z-10" : ""}`} style={{ "--x": `${tegak[0]}%`, "--y": `${tegak[1]}%`, "--lx": `${lebar[0]}%`, "--ly": `${lebar[1]}%` } as React.CSSProperties}>
                <button type="button" disabled={!buka} onClick={() => main(i)} onPointerEnter={() => ini && suruhBurung(burung.current, "dadah")} aria-label={`Level ${i + 1}, ${v.nama}${buka ? "" : ", masih terkunci"}`} className="group relative block w-full" {...gerak({ s: 0.2, tunda: 80 + i * 90, lama: 800, pegas: true })}>
                  <span className={`lencana relative mx-auto block w-[calc(17.5*var(--u))] transition-transform duration-200 group-enabled:group-hover:scale-105 group-enabled:group-active:scale-95 ${ini ? "lencana-kini" : buka ? "" : "lencana-kunci"}`}>
                    <img src={`/assets/anak-${v.ikon}.webp`} alt="" className="absolute inset-[17%] size-[66%] object-contain" />
                    {!buka && <span className="absolute inset-0 m-auto grid size-[42%] place-items-center rounded-full bg-white text-[#5b6b7d]"><Lock aria-hidden className="size-[56%]" strokeWidth={2.8} /></span>}
                  </span>
                  <span className={`relative -mt-[calc(2.6*var(--u))] inline-flex items-center gap-1 whitespace-nowrap rounded-full px-[calc(2.4*var(--u))] py-[calc(.7*var(--u))] text-[max(12px,3.4*var(--u))] font-bold leading-tight [box-shadow:0_3px_0_rgba(35,50,79,.3)] ${ini ? "bg-[#fff0b8]" : "bg-white"}`}>{ini && <Play aria-hidden className="size-[1em] fill-current" />}{v.nama}</span>
                  {n > 0 && <span className="absolute -top-[calc(2.6*var(--u))] left-0 w-full"><Bintang n={n} ukuran="size-[calc(5.4*var(--u))]" /></span>}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div aria-hidden className="burung-peta pointer-events-none fixed z-10"><BurungApi rendah ref={burung} className="inset-0 size-full" /></div>

      <nav aria-label="Menu anak" className="fixed inset-x-0 bottom-3 z-20 mx-auto [@media(max-height:500px)]:ml-3 flex w-fit items-center gap-2 rounded-full border-b-[6px] border-[#b9701f] bg-[#f3a93b] px-3 py-2 [box-shadow:0_8px_20px_rgba(15,60,80,.3)]">
        {([["Peta", "rumah", () => keKini("smooth")], ["Hadiah", "kado", () => setDialog("hadiah")]] as const).map(([nama, ikon, aksi]) => <button key={nama} type="button" onClick={aksi} className="flex min-h-14 items-center gap-2 rounded-full bg-[#fff3d6] py-1 pl-2 pr-4 text-base font-bold"><img src={`/assets/anak-${ikon}.webp`} alt="" className="size-10" />{nama}</button>)}
        <button type="button" onClick={() => (k.modeAnak ? setDialog("kunci") : keluar())} className="flex min-h-14 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-[#4a2c08]"><Lock aria-hidden size={18} strokeWidth={2.6} />Bunda</button>
      </nav>

      <DialogKunci buka={dialog === "kunci"} onTutup={() => setDialog(null)} onBenar={keluar} />
      <Dialog buka={dialog === "hadiah"} onTutup={() => setDialog(null)} judulId="judul-hadiah" className="!w-[min(460px,92vw)]">
        <div className="p-6 text-center">
          <h2 id="judul-hadiah" className="text-2xl font-bold">Hadiah {k.namaAnak}</h2>
          <p className="mt-1 text-base text-muted">Selesaikan level untuk membuka hadiahnya.</p>
          <ul className="mt-5 grid grid-cols-3 gap-3">{l.level.map((v, i) => <li key={v.nama} className="rounded-2xl bg-navy-soft p-3"><img src={`/assets/anak-${v.ikon}.webp`} alt="" className={`mx-auto w-full max-w-[90px] ${bintang[i] ? "" : "opacity-25 grayscale"}`} /><span className="mt-1 block text-sm font-semibold">{bintang[i] ? v.nama : "?"}</span></li>)}</ul>
          <button type="button" onClick={() => setDialog(null)} className="tombol-utama mt-6 !min-h-14 w-full !text-lg">Tutup</button>
        </div>
      </Dialog>
    </main>
  );
}
