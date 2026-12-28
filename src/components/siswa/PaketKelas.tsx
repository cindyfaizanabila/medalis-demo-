"use client";

import Link from "next/link";
import { KartuPaket } from "@/components/ui/KartuPaket";
import { saringLomba } from "@/data/daftar-lomba";
import { paketLomba } from "@/data/lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { KelasKosong } from "./KelasKosong";

/** Paket populer di dashboard, mengikuti jenjang siswa. */
export function PaketKelas() {
  const { kelas } = useKeadaan();
  const ada = saringLomba(kelas).length > 0;
  return (
    <section data-adegan>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Paket lomba populer untuk {kelas.jenjang}</h2>
        {ada && <Link href="/jelajah" className="flex min-h-11 items-center whitespace-nowrap font-semibold text-primary hover:underline">Lihat semua</Link>}
      </div>
      {ada ? (
        <ul className="grid gap-x-4 gap-y-14 pt-14 md:grid-cols-3">
          {paketLomba.slice(0, 3).map((p, i) => (
            <li key={p.nama} {...gerak({ y: 30, tunda: i * 80, lama: 500 })}><KartuPaket paket={p} tombol="sekunder" href={p.href?.replace("/lomba/", "/jelajah/") ?? "/jelajah"} /></li>
          ))}
        </ul>
      ) : <div className="mt-3"><KelasKosong kelas={kelas} polos /></div>}
    </section>
  );
}
