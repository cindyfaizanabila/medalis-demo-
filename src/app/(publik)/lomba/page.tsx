import type { Metadata } from "next";
import { DaftarLomba } from "@/components/lomba/DaftarLomba";

export const metadata: Metadata = { title: "Daftar Lomba | Medalis" };

export default function Halaman() {
  return <DaftarLomba />;
}
