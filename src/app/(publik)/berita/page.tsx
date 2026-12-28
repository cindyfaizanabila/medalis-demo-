import type { Metadata } from "next";
import { AjakanPaket } from "@/components/publik/AjakanPaket";
import { BarisArtikel, KartuArtikel } from "@/components/publik/KartuArtikel";
import { infoLomba, infoSamping, konsep, sorotan } from "@/data/artikel";
import { gerak } from "@/lib/gerak";

export const metadata: Metadata = { title: "Berita | Medalis" };
const judul = "text-[28px] font-bold leading-tight lg:text-[32px]";

export default function Berita() {
  return (
    <>
      <div className="mx-auto max-w-[1152px] space-y-9 px-4 pt-14">
        <section>
          <h1 className={judul} {...gerak({ x: -60 })}><span className="text-gold-text">Artikel</span> terbaru</h1>
          <div className="mt-6 grid gap-4 lg:grid-cols-[2fr_1fr] lg:grid-rows-2">
            {sorotan.map((a, i) => (
              <div key={a.slug} className={`grid ${i ? "min-h-[190px]" : "min-h-[320px] lg:row-span-2 lg:min-h-[400px]"}`} {...gerak(i ? { x: 120, tunda: 120 + i * 110, lama: 900 } : { y: 60, tunda: 100, lama: 900 })}>
                <KartuArtikel a={a} besar={!i} />
              </div>
            ))}
          </div>
        </section>
        <section data-adegan>
          <h2 className={judul} {...gerak({ x: -60 })}>Konsep pelajaran</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {konsep.map((a, i) => <div key={a.slug} className="grid min-h-[280px]" {...gerak({ y: 70, tunda: 100 + i * 120, lama: 850 })}><KartuArtikel a={a} /></div>)}
          </div>
        </section>
        <section data-adegan>
          <h2 className={judul} {...gerak({ x: -60 })}>Info lomba</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-[776px_1fr]">
            <div className="grid gap-4 sm:grid-cols-2">
              {infoLomba.map((a, i) => <div key={a.slug} className="grid min-h-[240px]" {...gerak({ y: 70, tunda: 100 + i * 100, lama: 850 })}><KartuArtikel a={a} /></div>)}
            </div>
            <ul className="space-y-4">
              {infoSamping.map((a, i) => <li key={a.slug} {...gerak({ x: 80, tunda: 200 + i * 120 })}><BarisArtikel a={a} /></li>)}
            </ul>
          </div>
        </section>
      </div>
      <div className="pb-16"><AjakanPaket umum /></div>
    </>
  );
}
