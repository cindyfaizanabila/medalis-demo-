"use client";

import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoLomba } from "@/components/ui/LogoLomba";
import { saringLomba, teksSiswa } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { PilihKelas } from "./PilihKelas";

/** Bar pencarian di dashboard: hasilnya muncul langsung di bawah kolom, sesuai kelas yang dipilih. */
export function CariLomba() {
  const { kelas } = useKeadaan();
  const router = useRouter();
  const [cari, setCari] = useState("");
  const [buka, setBuka] = useState(false);
  const ref = useRef<HTMLFormElement>(null);
  const hasil = saringLomba(kelas, cari);

  useEffect(() => {
    if (!buka) return;
    const klik = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setBuka(false); };
    document.addEventListener("pointerdown", klik);
    return () => document.removeEventListener("pointerdown", klik);
  }, [buka]);

  return (
    <div className="kartu relative z-20 !mt-4 flex flex-col gap-3 p-3 shadow-angkat md:flex-row md:items-center md:gap-5" {...gerak({ y: 14, tunda: 40, lama: 400 })}>
      <form ref={ref} role="search" className="relative flex-1" onKeyDown={(e) => { if (e.key === "Escape") setBuka(false); }}
        onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setBuka(false); }}
        onSubmit={(e) => { e.preventDefault(); if (cari.trim() && hasil[0]) router.push(`/jelajah/${hasil[0].slug}`); }}>
        <label className="flex h-11 items-center gap-2.5 rounded-full border border-line px-4 transition-[border-color,box-shadow] duration-200 focus-within:border-primary focus-within:[box-shadow:0_0_0_4px_color-mix(in_srgb,var(--primary)_12%,transparent)] md:h-10">
          <Search aria-hidden size={17} className="shrink-0" />
          <input type="search" aria-label="Cari lomba" autoComplete="off" value={cari} placeholder="Coba cari lombamu di sini"
            onChange={(e) => { setCari(e.target.value); setBuka(true); }} onFocus={() => setBuka(true)}
            className="w-full bg-transparent text-base !outline-none placeholder:text-muted lg:text-sm" />
        </label>
        {buka && cari.trim() && (
          <div aria-live="polite" className="absolute inset-x-0 top-full z-20 mt-2 rounded-2xl border border-line bg-surface p-2 shadow-angkat" {...gerak({ y: -6, lama: 180 })}>
            {hasil.length ? (
              <ul>
                {hasil.map((l) => (
                  <li key={l.slug}>
                    <Link href={`/jelajah/${l.slug}`} className="flex min-h-12 items-center gap-3 rounded-xl px-2.5 py-1.5 hover:bg-navy-soft focus-visible:bg-navy-soft">
                      <LogoLomba lomba={l} className="size-9 rounded-lg" tanpaLogo="bg-navy-soft text-primary" />
                      <span className="flex-1"><strong className="block text-sm font-semibold">{l.nama}</strong><span className="block text-kecil text-muted">{l.penyelenggara}</span></span>
                      <span className="hidden text-kecil text-muted sm:block">{l.status}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : <p className="px-2.5 py-2 text-muted">Tidak ada lomba “{cari.trim()}” untuk {teksSiswa(kelas)}.</p>}
          </div>
        )}
      </form>
      <div className="flex items-center justify-between gap-3 border-line md:border-l md:pl-5">
        <span className="whitespace-nowrap font-semibold">Pilih Kelas:</span>
        <PilihKelas emas />
      </div>
    </div>
  );
}
