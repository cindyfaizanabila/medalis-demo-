import type { Metadata } from "next";
import { RingkasanHasil } from "@/components/siswa/RingkasanHasil";

export const metadata: Metadata = { title: "Ringkasan Hasil | Medalis" };

export default function Halaman() {
  return <RingkasanHasil />;
}
