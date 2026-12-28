"use client";

import { useState } from "react";
import { Segera } from "@/components/ui/Segera";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { Judul } from "./Judul";
import { BATAS_TARGET, DeretTarget } from "./LombaTarget";

export function LombaSaya() {
  const { target } = useKeadaan();
  const [edit, setEdit] = useState(false);
  const mode = edit && target.length > 0;
  return (
    <>
      <Judul judul="Lomba Saya" teks={target.length ? `Kamu sedang mempersiapkan ${target.length} lomba.` : "Kamu belum memilih lomba."} />
      <section>
        <div className="mb-3 flex min-h-11 items-center gap-2">
          <h2 className="text-lg font-semibold">Lomba target</h2>
          <span className="text-kecil text-muted">{target.length} dari {BATAS_TARGET}</span>
          {target.length > 0 && <button type="button" onClick={() => setEdit(!mode)} className="tombol-sekunder ml-auto">{mode ? "Selesai Edit" : "Edit"}</button>}
        </div>
        <DeretTarget edit={mode} />
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">Lomba selesai</h2>
        <div className="kartu flex flex-wrap items-center justify-between gap-4 p-5 shadow-angkat" {...gerak({ y: 24, tunda: 300, lama: 450 })}>
          <div>
            <h3 className="font-semibold">OMK Malang 2027</h3>
            <p className="mt-1 text-kecil text-muted">Babak kota, 23 Jan 2027. Bagaimana hasilnya? Catatan ini hanya untukmu dan rapormu.</p>
          </div>
          <Segera pesan="Formulir catat hasil belum dibuat." className="tombol-sekunder">Catat Hasil</Segera>
        </div>
      </section>
    </>
  );
}
