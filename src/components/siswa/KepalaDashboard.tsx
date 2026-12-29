"use client";

import { siswa } from "@/data/siswa";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { AjakanTutor } from "./AjakanTutor";
import { FotoSiswa } from "./FotoSiswa";
import { Streak } from "./Streak";

export function KepalaDashboard() {
  const { nama } = useKeadaan();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-3" {...gerak({ y: 12, lama: 400 })}>
        <FotoSiswa className="size-12" />
        <div className="min-w-0">
          <h1 className="text-lg font-bold leading-tight [overflow-wrap:anywhere]">{nama}</h1>
          <p className="mt-0.5 text-kecil text-muted">{siswa.tanggal} <span className="tag ml-1.5">Contoh</span></p>
        </div>
      </div>
      <div className="flex flex-wrap items-stretch gap-3 max-sm:w-full"><AjakanTutor /><Streak /></div>
    </div>
  );
}
