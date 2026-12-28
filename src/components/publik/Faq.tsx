import { ChevronDown } from "lucide-react";
import { Medalis, TeksMedalis } from "@/components/ui/Medalis";
import { tanyaJawab } from "@/data/berita";
import { gerak } from "@/lib/gerak";
import { TombolWa } from "./TombolWa";

/** Tanya jawab. `konsultasi` mengganti judul kiri untuk halaman Paket Belajar. */
export function Faq({ konsultasi = false }: { konsultasi?: boolean }) {
  return (
    <section data-adegan className="mx-auto grid max-w-[1028px] gap-10 px-4 py-14 lg:grid-cols-[427px_1fr] lg:gap-[71px]">
      <div {...gerak({ x: -60, lama: 750 })}>
        <h2 className="relative inline-block text-[28px] font-bold leading-[1.4]">
          {konsultasi ? <>Mau Konsultasi dulu<br />dengan</> : <>Punya pertanyaan<br />tentang</>} <Medalis />?
          <img src="/assets/garis-aksen.svg" alt="" width={32} height={25} className="absolute -right-7 -top-4 sm:-right-9" {...gerak({ s: 0, r: -40, tunda: 420, pegas: true })} />
        </h2>
        <p className="mt-3 max-w-[370px] text-sm leading-[23px] text-muted">Konsultasi langsung dengan tim <Medalis /> lewat WhatsApp. Kami bantu jawab pertanyaanmu seputar lomba dan paket belajar.</p>
        <div className="mt-4"><TombolWa /></div>
      </div>
      <div>
        <h3 className="text-lg font-bold" {...gerak({ x: 60, tunda: 150 })}>Mungkin pertanyaanmu sudah terjawab di sini.</h3>
        {tanyaJawab.map((f, i) => (
          <details key={f.tanya} name="faq" open={i === 0} className="group border-b border-line" {...gerak({ x: 70, tunda: 260 + i * 120 })}>
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
              <span><TeksMedalis teks={f.tanya} /></span><ChevronDown aria-hidden size={16} className="shrink-0 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="pb-4 text-sm text-muted"><TeksMedalis teks={f.jawab} /></p>
          </details>
        ))}
      </div>
    </section>
  );
}
