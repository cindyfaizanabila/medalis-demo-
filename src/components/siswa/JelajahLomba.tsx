"use client";

import { useState } from "react";
import { KalenderLomba } from "@/components/lomba/KalenderLomba";
import { KartuLomba } from "@/components/lomba/KartuLomba";
import { KotakCari } from "@/components/ui/KotakCari";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { Segera } from "@/components/ui/Segera";
import { saringLomba, teksSiswa } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { Judul } from "./Judul";
import { KelasKosong } from "./KelasKosong";
import { PilihKelas } from "./PilihKelas";
import { BATAS_TARGET } from "./LombaTarget";

export function JelajahLomba() {
  const { target, kelas } = useKeadaan();
  const [cari, setCari] = useState("");
  const [tampilan, setTampilan] = useState("Daftar");
  const lomba = saringLomba(kelas, cari);
  return (
    <>
      <Judul judul={`Lomba untuk ${teksSiswa(kelas)}`} teks="Buka satu lomba untuk memilih bidang dan menambahkannya ke target."><PilihKelas /></Judul>
      {!saringLomba(kelas).length ? <KelasKosong kelas={kelas} polos /> : <>
      <div className="!mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <KotakCari nilai={cari} onUbah={setCari} />
        <PilPilihan label="Tampilan" gaya="garis" pilihan={[{ nilai: "Daftar" }, { nilai: "Kalender" }]} dipilih={tampilan} onPilih={setTampilan} />
      </div>
      {tampilan === "Daftar" ? (
        <div className="!mt-5">
          <p aria-live="polite" className="text-kecil text-muted">{lomba.length} lomba, {target.length} dari {BATAS_TARGET} target terisi</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {lomba.map((l, i) => (
              <li key={l.slug} {...gerak({ y: 30, tunda: 80 + i * 70, lama: 500 })}><KartuLomba lomba={l} href={`/jelajah/${l.slug}`} tombol="Lihat Detail" target={target.some((t) => t.slug === l.slug)} /></li>
            ))}
          </ul>
          {!lomba.length && <p className="mt-6">Tidak ada lomba yang cocok dengan “{cari}”.</p>}
        </div>
      ) : <div {...gerak({ y: 24, lama: 450 })}><KalenderLomba lomba={lomba} judul={`Kalender Lomba ${kelas.jenjang}`} /></div>}
      </>}
      <p>Lomba yang kamu cari tidak ada? <Segera pesan="Formulir usulan lomba belum dibuat." className="ml-1 min-h-11 font-bold text-primary hover:underline">Usulkan lomba</Segera></p>
    </>
  );
}
