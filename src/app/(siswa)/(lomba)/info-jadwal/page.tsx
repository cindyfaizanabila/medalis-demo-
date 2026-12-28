import type { Metadata } from "next";
import { InfoJadwal } from "@/components/siswa/InfoJadwal";

export const metadata: Metadata = { title: "Info dan Jadwal | Medalis" };

export default function Halaman() {
  return <InfoJadwal />;
}
