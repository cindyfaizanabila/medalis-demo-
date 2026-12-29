import { Check, Flame } from "lucide-react";
import { beruntun, HARI_KE, mingguIni } from "@/data/siswa";
import { gerak } from "@/lib/gerak";

/** Hari belajar beruntun dan minggu ini, di kanan nama siswa. */
export function Streak() {
  return (
    <section aria-label="Streak belajar" className="kartu flex items-center justify-between gap-2 px-3 py-2.5 max-sm:w-full sm:gap-3" {...gerak({ y: 12, tunda: 60, lama: 400 })}>
      <p className="flex items-center gap-2 sm:gap-2.5">
        <Flame aria-hidden size={26} className="shrink-0 fill-kuning text-oranye" />
        <span className="leading-tight"><strong className="block whitespace-nowrap text-base leading-tight">{beruntun} hari</strong><span className="text-kecil text-muted">beruntun</span></span>
      </p>
      <ul className="grid flex-1 grid-cols-7 border-l border-line pl-1.5 sm:flex sm:gap-1 sm:pl-3">
        {mingguIni.map(([h, ya], i) => (
          <li key={h} className={`text-center text-kecil leading-none max-sm:text-[12px] max-sm:tracking-tight ${i === HARI_KE ? "font-bold" : "text-muted"}`}>
            <span className={`mx-auto mb-1 grid size-6 place-items-center rounded-full ${ya ? "bg-gold text-[#0f1b33]" : "border border-line"}`}>{ya && <Check aria-label="Belajar" size={13} strokeWidth={3} />}</span>{h}
          </li>
        ))}
      </ul>
    </section>
  );
}
