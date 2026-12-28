import type { Metadata } from "next";
import { DaftarTryout } from "@/components/siswa/DaftarTryout";

export const metadata: Metadata = { title: "Tryout | Medalis" };

export default function Halaman() {
  return <DaftarTryout />;
}
