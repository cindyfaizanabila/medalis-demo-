"use client";

import { useState } from "react";
import { Bintang } from "@/components/ui/Bintang";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { saringTestimoni, testimoniLengkap } from "@/data/testimoni";
import { gerak } from "@/lib/gerak";

export function DaftarTestimoni() {
  const [saring, setSaring] = useState("Terbaru");
  const daftar = testimoniLengkap.filter((t) => saring === "Terbaru" || t.label.includes(saring));
  return (
    <>
      <PilPilihan label="Saring testimoni" className="mt-9 justify-center" pilihan={saringTestimoni.map((nilai) => ({ nilai }))} dipilih={saring} onPilih={setSaring} />
      <ul className="mt-12 grid gap-x-8 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
        {daftar.map((t, i) => (
          <li key={saring + t.nama} className="grid" {...gerak({ y: 64, tunda: 100 + (i % 3) * 110, lama: 800 })}>
            <article className="kartu naik flex flex-col p-6 shadow-angkat">
              <div className="flex items-center gap-3">
                <span aria-hidden className="grid size-11 place-items-center rounded-full bg-navy-soft text-sm font-bold text-primary">{t.nama[0]}</span>
                <div><h3 className="font-semibold">{t.nama}</h3><p className="text-kecil text-muted">{t.info}</p><Bintang /></div>
              </div>
              <blockquote className="mt-4 flex-1">{t.isi}</blockquote>
              <p className="mt-4 text-sm font-semibold text-primary">Hasil: {t.hasil}</p>
            </article>
          </li>
        ))}
      </ul>
      {!daftar.length && <p className="text-center text-muted">Belum ada testimoni {saring}.</p>}
    </>
  );
}
