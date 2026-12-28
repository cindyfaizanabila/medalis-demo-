import { Star } from "lucide-react";
import { DeretOtomatis } from "@/components/ui/DeretOtomatis";
import { Medalis } from "@/components/ui/Medalis";
import { testimoni } from "@/data/berita";
import { gerak } from "@/lib/gerak";
import { TombolGeser } from "./TombolGeser";

export function Testimoni() {
  const deret = (salinan = false) => testimoni.map((t, i) => (
    <li key={t.nama} aria-hidden={salinan || undefined} className="flex w-[85%] shrink-0 snap-start flex-col md:w-[calc((100%-48px)/3)]"
      {...(salinan ? {} : gerak({ y: 64, tunda: 150 + Math.min(i, 3) * 130, lama: 800 }))}>
      <span aria-hidden className="text-[42px] font-bold leading-8 text-primary">“</span>
      <blockquote className="mt-4 flex-1 text-sm leading-[23px]">{t.isi}</blockquote>
      <div className="mt-4 flex gap-2.5 border-t border-line pt-4">
        {t.foto
          ? <img src={`/assets/${t.foto}.png`} alt="" width={50} height={50} className="size-12 rounded-full" />
          : <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-navy-soft text-kecil font-bold text-primary">{t.inisial}</span>}
        <div className="text-kecil">
          <p className="font-bold">{t.nama}</p>
          <p className="text-muted">{t.info}</p>
          <p className="mt-1 flex gap-0.5 text-gold" aria-label="Bintang 5 dari 5 (contoh)">
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} aria-hidden size={13} fill="currentColor" />)}
          </p>
        </div>
      </div>
    </li>
  ));
  return (
    <section data-adegan id="testimoni" className="mx-auto max-w-[1028px] px-4 pb-14">
      <div className="flex flex-wrap items-end gap-3" {...gerak({ x: -60 })}>
        <h2 className="text-[26px] font-bold leading-[1.4] lg:text-[28px]">Kata Mereka tentang<br /><Medalis /></h2>
        <span className="tag mb-2">Contoh</span>
        <div className="mb-1 ml-auto"><TombolGeser target="deret-testimoni" /></div>
      </div>
      <DeretOtomatis id="deret-testimoni" className="mt-6 gap-6" tunggu={1000} salinan={deret(true)}>{deret()}</DeretOtomatis>
    </section>
  );
}
