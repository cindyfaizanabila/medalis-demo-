import { ChevronDown } from "lucide-react";
import { tanyaJawab } from "@/data/berita";
import { gerak } from "@/lib/gerak";
import { TombolWa } from "./TombolWa";

/** Tanya jawab. `konsultasi` mengganti judul kiri untuk halaman Paket Belajar. */
export function Faq({ konsultasi = false }: { konsultasi?: boolean }) {
  return (
    <section data-adegan className="mx-auto grid max-w-[1028px] gap-10 px-4 py-14 lg:grid-cols-[427px_1fr] lg:gap-[71px]">
      <div {...gerak({ x: -60, lama: 750 })}>
        <h2 className="relative inline-block text-[28px] font-bold leading-[1.4]">
          {konsultasi ? <>Mau Konsultasi dulu<br />dengan</> : <>Punya pertanyaan<br />tentang</>} Medalis?
          <img src="/assets/garis-aksen.svg" alt="" width={32} height={25} className="absolute -right-7 -top-4 sm:-right-9" {...gerak({ s: 0, r: -40, tunda: 420, pegas: true })} />
        </h2>
        <p className="mt-3 max-w-[370px] text-sm leading-[23px] text-muted">Konsultasi langsung dengan tim Medalis lewat WhatsApp. Kami bantu jawab pertanyaanmu seputar lomba dan paket belajar.</p>
        <div className="mt-4"><TombolWa /></div>
      </div>
      <div>
        <h3 className="text-xl font-bold leading-snug text-primary sm:text-[22px]" {...gerak({ x: 60, tunda: 150 })}>Mungkin pertanyaanmu ada di sini</h3>
        {tanyaJawab.map((f, i) => (
          <details key={f.tanya} name="faq" open={i === 0} className="kartu group mt-3 transition-[border-color,box-shadow] duration-200 first-of-type:mt-5 hover:border-primary open:border-primary open:shadow-angkat" {...gerak({ x: 70, tunda: 260 + i * 120 })}>
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[15px] font-semibold sm:px-5 [&::-webkit-details-marker]:hidden">
              <span>{f.tanya}</span><span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-navy-soft text-primary transition-[rotate] duration-200 group-open:rotate-180"><ChevronDown size={16} /></span>
            </summary>
            <p className="px-4 pb-4 text-sm leading-relaxed text-muted sm:px-5">{f.jawab}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
