import type { Metadata } from "next";
import { JadwalLomba } from "@/components/siswa/HalamanBunda";

export const metadata: Metadata = { title: "Jadwal Lomba | Medalis" };

export default function Halaman() {
  return <JadwalLomba />;
}
