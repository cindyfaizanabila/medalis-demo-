"use client";

import { teksSiswa } from "@/data/daftar-lomba";
import { siswa } from "@/data/siswa";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { FotoSiswa } from "./FotoSiswa";

export function KepalaDashboard() {
  const { kelas } = useKeadaan();
  return (
    <div className="flex items-center gap-3" {...gerak({ y: 12, lama: 400 })}>
      <FotoSiswa className="size-12" />
      <div>
        <h1 className="text-lg font-bold leading-tight">{siswa.nama}</h1>
        <p className="mt-0.5 text-kecil text-muted">{teksSiswa(kelas)}, {siswa.tanggal} <span className="tag ml-1.5">Contoh</span></p>
      </div>
    </div>
  );
}
