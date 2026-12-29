"use client";

import Link from "next/link";
import { useKeadaan } from "@/lib/keadaan";
import { materiSiswa } from "@/lib/materi";

/** Daftar modul satu topik. Tiap ruas garis kuning kalau modulnya sudah dikerjakan. */
export function ModulTopik({ topik, aktif }: { topik: string; aktif: string }) {
  const { modul } = materiSiswa(useKeadaan()).find((t) => t.slug === topik)!;
  return (
    <ol className="relative">
      {modul.map((m, i) => (
        <li key={m.slug} className="relative flex h-11 items-center gap-2.5">
          {/* Ruas dari titik sebelumnya; tiap baris 44px. */}
          {i > 0 && <span aria-hidden className={`absolute -top-[22px] left-[7px] h-11 w-[3px] transition-colors duration-300 ${m.persen ? "bg-gold" : "bg-line"}`} />}
          <span aria-hidden className={`relative z-[1] grid size-[17px] shrink-0 place-items-center rounded-full border-2 bg-surface transition-colors duration-300 ${m.persen ? "border-gold" : "border-line"}`}><span className={`size-2 rounded-full transition-colors duration-300 ${m.persen ? "bg-gold" : "bg-line"}`} /></span>
          <Link href={`/materi/${m.slug}`} aria-current={m.slug === aktif ? "page" : undefined} className={`flex h-9 flex-1 items-center rounded-xl px-3 text-kecil ${m.slug === aktif ? "bg-navy-soft font-semibold text-primary" : "hover:bg-bg"}`}>{m.judul}</Link>
        </li>
      ))}
    </ol>
  );
}
