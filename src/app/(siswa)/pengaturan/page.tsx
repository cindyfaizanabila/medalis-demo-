import type { Metadata } from "next";
import { Pengaturan } from "@/components/siswa/Pengaturan";

export const metadata: Metadata = { title: "Pengaturan | Medalis" };

export default function Halaman() {
  return <Pengaturan />;
}
