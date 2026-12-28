"use client";

import { Lock, Star } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { perhentian } from "@/data/belajar";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { MainPola } from "./MainPola";

const bar = "mx-auto flex min-h-20 max-w-[1200px] items-center justify-between rounded-full bg-surface px-3 shadow-angkat sm:px-5";
const Bintang = ({ n }: { n: number }) => <span role="img" aria-label={`${n} bintang`} className="mt-1 flex justify-center gap-1 text-gold">{Array.from({ length: n }, (_, i) => <Star key={i} aria-hidden size={26} fill="currentColor" />)}</span>;

/** Versi TK sampai SD kelas 3: peta, permainan, lalu bintang. */
export function PetaBelajar() {
  const { bintangPola, ubah } = useKeadaan();
  const [layar, setLayar] = useState<"peta" | "main" | "bintang">("peta");

  if (layar === "main") return <MainPola gayaBar={bar} onKeluar={() => setLayar("peta")} onSelesai={() => { ubah({ bintangPola: 3 }); setLayar("bintang"); }} />;
  if (layar === "bintang") {
    return (
      <main className="di-gelap grid min-h-dvh place-items-center bg-gradient-to-br from-dark via-primary to-biru p-6 text-center text-on-dark">
        <div>
          <div role="img" aria-label="Tiga bintang" className="flex items-end justify-center gap-3 text-gold sm:gap-6">
            {[130, 170, 130].map((u, i) => <span key={i} className="block" {...gerak({ s: 0, r: -60, tunda: i * 180, lama: 1000, pegas: true })}><Star aria-hidden size={u} fill="currentColor" className={`h-auto max-w-[26vw] ${i === 1 ? "mb-6" : ""}`} /></span>)}
          </div>
          <h1 className="mt-10 text-[32px] font-bold sm:text-[40px]" {...gerak({ y: 30, tunda: 650 })}>Kamu menyelesaikan Pola!</h1>
          <button type="button" autoFocus onClick={() => setLayar("peta")} className="tombol-utama mt-8 !min-h-16 !px-12 !text-xl">Lanjut ke Peta</button>
        </div>
      </main>
    );
  }
  return (
    <main className="min-h-dvh overflow-hidden bg-navy-soft px-4 pt-5">
      <header className={bar}>
        <Link href="/lomba" aria-label="Medalis, keluar dari Peta Belajar" className="flex min-h-16 items-center gap-4"><img src="/assets/logo.svg" alt="" width={40} height={40} /><span className="text-xl font-bold sm:text-2xl">Halo, Nala</span></Link>
        <p className="flex items-center gap-3 text-2xl font-bold"><span className="grid size-12 place-items-center rounded-full bg-primary text-gold"><Star aria-label="Bintang terkumpul" size={26} fill="currentColor" /></span>{5 + bintangPola}</p>
      </header>
      <h1 className="sr-only">Peta Belajar</h1>
      {/* Layar lebar: peta berliku. Layar kecil: perhentian menurun. */}
      <div className="relative mx-auto max-w-[1440px] md:-mt-[100px] md:aspect-[1440/900]">
        <img src="/assets/tk-jalan.svg" alt="" className="absolute left-[4.93%] top-[20.33%] hidden w-[86.53%] md:block" />
        <img src="/assets/tk-titik-jalan.svg" alt="" className="absolute left-[5.31%] top-[20.95%] hidden w-[85.76%] md:block" />
        <img src="/assets/tk-piala.svg" alt="Piala di ujung jalan" className="absolute left-[86.7%] top-[12.4%] hidden w-[8.3%] md:block" {...gerak({ s: 0.2, tunda: 700, pegas: true })} />
        <ol className="grid gap-9 py-10 md:contents">
          {perhentian.map((p, i) => {
            const n = p.main ? bintangPola : p.bintang ?? 0;
            return (
              <li key={p.nama} className="text-center md:absolute md:w-[220px] md:-translate-x-1/2 md:-translate-y-[68px]" style={{ left: `${p.x / 14.4}%`, top: `${p.y / 9}%` }}>
                <div {...gerak({ s: 0.2, tunda: 100 + i * 120, lama: 900, pegas: true })}>
                  <span className={`relative mx-auto block size-[136px] rounded-full ${p.main ? "outline outline-[6px] outline-gold" : ""}`}>
                    <img src={`/assets/${p.ikon}.svg`} alt="" width={136} height={136} className={`rounded-full shadow-angkat ${p.terkunci ? "opacity-50" : ""}`} />
                    {p.terkunci && <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-surface text-muted"><Lock aria-label="Terkunci" size={28} /></span>}
                  </span>
                  <h2 className={`mt-3 text-xl font-semibold ${p.terkunci ? "text-muted" : ""}`}>{p.nama}</h2>
                  {n > 0 && <Bintang n={n} />}
                  {p.main && <button type="button" onClick={() => setLayar("main")} aria-label={`Main ${p.nama}`} className="tombol-utama mt-2 !min-h-16 min-w-[148px] !text-xl">{n ? "Main lagi" : "Main"}</button>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
