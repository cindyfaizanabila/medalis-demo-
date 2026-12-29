"use client";

import Link from "next/link";
import { KartuLomba } from "@/components/lomba/KartuLomba";
import { saringLomba } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { KelasKosong } from "./KelasKosong";

/** Lomba populer di bawah dashboard, mengikuti jenjang siswa. Kartunya sama dengan Jelajah Lomba. */
export function PaketKelas() {
  const { kelas, target } = useKeadaan();
  const lomba = saringLomba(kelas).filter((l) => !l.selesai).slice(0, 3);
  return (
    <section data-adegan>
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">Lomba populer{kelas.jenjang && ` untuk ${kelas.jenjang}`}</h2>
        {lomba.length > 0 && <Link href="/jelajah" className="flex min-h-11 items-center whitespace-nowrap font-semibold text-primary hover:underline">Lihat semua</Link>}
      </div>
      {lomba.length ? (
        <ul className="mt-3 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {lomba.map((l, i) => (
            <li key={l.slug} {...gerak({ y: 30, tunda: i * 80, lama: 500 })}><KartuLomba lomba={l} href={`/jelajah/${l.slug}`} tombol="Lihat Detail" target={target.some((t) => t.slug === l.slug)} /></li>
          ))}
        </ul>
      ) : <div className="mt-3"><KelasKosong kelas={kelas} polos /></div>}
    </section>
  );
}
