import type { Metadata } from "next";
import { RingkasanLomba } from "@/components/siswa/RingkasanLomba";

export const metadata: Metadata = { title: "Ringkasan | Medalis" };

export default function Halaman() {
  return <RingkasanLomba />;
}
