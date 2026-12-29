"use client";

import { anakKecil } from "@/data/anak";
import { useKeadaan } from "@/lib/keadaan";
import { DashboardBunda } from "./DashboardBunda";

/** TK sampai SD kelas 3 memakai dashboard orang tua, selain itu dashboard siswa (`children`). */
export function Dasbor({ children }: { children: React.ReactNode }) {
  const { kelas } = useKeadaan();
  return anakKecil(kelas) ? <DashboardBunda /> : <div className="khusus-siswa dasbor-siswa space-y-5">{children}</div>;
}
