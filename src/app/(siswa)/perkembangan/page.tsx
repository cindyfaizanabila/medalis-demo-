import type { Metadata } from "next";
import { Perkembangan } from "@/components/siswa/HalamanBunda";

export const metadata: Metadata = { title: "Perkembangan | Medalis" };

export default function Halaman() {
  return <Perkembangan />;
}
