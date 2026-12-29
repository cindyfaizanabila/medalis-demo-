import type { Metadata } from "next";
import { Suspense } from "react";
import { PilihLomba } from "@/components/siswa/PilihLomba";
import { PilihLombaDariAlamat } from "@/components/siswa/PilihLombaDariAlamat";

export const metadata: Metadata = { title: "Pilih Lomba | Medalis" };

export default function Halaman() {
  return (
    <Suspense fallback={<PilihLomba />}>
      <PilihLombaDariAlamat />
    </Suspense>
  );
}
