import { DeretOtomatis } from "@/components/ui/DeretOtomatis";
import { KartuPaket } from "@/components/ui/KartuPaket";
import { TombolLebar } from "@/components/ui/TombolLebar";
import { paketLomba } from "@/data/lomba";
import { gerak } from "@/lib/gerak";
import { DialogJenjang } from "./DialogJenjang";
import { TombolGeser } from "./TombolGeser";

export function PaketPopuler() {
  const deret = (salinan = false) => paketLomba.map((p, i) => (
    <li key={p.nama} aria-hidden={salinan || undefined} className="w-[250px] shrink-0 snap-start lg:w-[calc((100%-48px)/4)]"
      {...(salinan ? {} : gerak({ y: 70, s: 0.62, tunda: 120 + Math.min(i, 4) * 115, lama: 1000, pegas: true }))}>
      <KartuPaket paket={p} tombol="utama" href={p.href ?? "/lomba"} />
    </li>
  ));
  return (
    <section data-adegan id="paket" className="mx-auto max-w-[1100px] px-4 pt-24 lg:px-[52px]">
      <div className="flex flex-wrap items-center gap-3.5" {...gerak({ y: 40 })}>
        <h2 className="text-[21px] font-bold">Paket lomba populer untuk</h2>
        <DialogJenjang otomatis />
        <span className="tag">Contoh</span>
        <div className="ml-auto"><TombolGeser target="deret-paket" /></div>
      </div>
      <DeretOtomatis id="deret-paket" className="pudar-tepi -mx-4 scroll-px-4 gap-4 px-4 pb-8 pt-14" salinan={deret(true)}>{deret()}</DeretOtomatis>
      <div className="flex justify-end"><TombolLebar href="/lomba">Lihat semua</TombolLebar></div>
    </section>
  );
}
