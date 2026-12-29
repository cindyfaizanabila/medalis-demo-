"use client";

import { Check, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { kelasPer, teksSiswa } from "@/data/daftar-lomba";
import { useKeadaan } from "@/lib/keadaan";

/** Dropdown jenjang dan kelas siswa. Panelnya menempel ke bungkus `relative` terdekat. `emas`: tombol kotak emas untuk bar pencarian. */
export function PilihKelas({ emas = false }: { emas?: boolean }) {
  const { kelas, ubah } = useKeadaan();
  const [buka, setBuka] = useState(false);
  const [jenjang, setJenjang] = useState(kelas.jenjang || "SMP");
  const ref = useRef<HTMLDivElement>(null);
  const tombol = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!buka) return;
    const klik = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setBuka(false); };
    const tekan = (e: KeyboardEvent) => { if (e.key === "Escape") { setBuka(false); tombol.current?.focus(); } };
    document.addEventListener("pointerdown", klik);
    document.addEventListener("keydown", tekan);
    return () => { document.removeEventListener("pointerdown", klik); document.removeEventListener("keydown", tekan); };
  }, [buka]);

  const pilih = (k: string) => { ubah({ kelas: { jenjang, kelas: k } }); setBuka(false); tombol.current?.focus(); };
  return (
    <div ref={ref}>
      <button ref={tombol} type="button" aria-expanded={buka} aria-label={kelas.jenjang ? `Jenjang dan kelas: ${teksSiswa(kelas)}` : "Pilih jenjang dan kelas"} onClick={() => { setJenjang(kelas.jenjang || "SMP"); setBuka(!buka); }}
        className={emas
          ? "flex min-h-11 items-center gap-3 whitespace-nowrap rounded-xl border border-gold bg-[color-mix(in_srgb,var(--gold)_10%,var(--surface))] pl-4 pr-2.5 text-sm font-semibold hover:bg-[color-mix(in_srgb,var(--gold)_18%,var(--surface))] md:min-h-10"
          : "flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border-[1.5px] border-primary bg-surface px-4 text-sm font-bold text-primary hover:bg-navy-soft sm:min-h-9"}>
        {kelas.jenjang ? teksSiswa(kelas) : "Belum dipilih"}
        <span aria-hidden className={emas ? "grid size-6 place-items-center rounded-full bg-gradient-to-br from-kuning to-oranye text-[#0f1b33]" : ""}><ChevronDown size={15} strokeWidth={emas ? 3 : 2} className={`transition-transform duration-200 ${buka ? "rotate-180" : ""}`} /></span>
      </button>
      {buka && (
        <div className="absolute inset-x-0 top-full z-10 mt-2 rounded-2xl border border-line bg-surface p-3 shadow-angkat sm:left-auto sm:w-[290px]" data-gerak="" style={{ "--y": "-6px", "--lama": "180ms" } as React.CSSProperties}>
          <p className="mb-1.5 px-1 text-kecil text-muted">Jenjang</p>
          <div role="group" aria-label="Jenjang" className="grid grid-cols-4 gap-1 rounded-xl bg-navy-soft p-1">
            {Object.keys(kelasPer).map((j) => (
              <button key={j} type="button" aria-pressed={j === jenjang} onClick={() => setJenjang(j)}
                className={`min-h-10 rounded-lg text-kecil font-semibold sm:min-h-8 ${j === jenjang ? "bg-surface text-primary" : "text-muted hover:text-primary"}`}>{j}</button>
            ))}
          </div>
          <p className="mb-1 mt-3 px-1 text-kecil text-muted">Kelas</p>
          <ul>
            {kelasPer[jenjang].map((k) => {
              const ini = jenjang === kelas.jenjang && k === kelas.kelas;
              return (
                <li key={k}><button type="button" aria-pressed={ini} onClick={() => pilih(k)}
                  className={`flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-left text-sm sm:min-h-9 ${ini ? "bg-navy-soft font-semibold text-primary" : "hover:bg-bg"}`}>{k}{ini && <Check aria-hidden size={15} />}</button></li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
