import type { Metadata } from "next";
import { LombaSaya } from "@/components/siswa/LombaSaya";

export const metadata: Metadata = { title: "Lomba Saya | Medalis" };

export default function Halaman() {
  return <LombaSaya />;
}
