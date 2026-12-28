import type { Metadata } from "next";
import { DaftarMateri } from "@/components/siswa/DaftarMateri";

export const metadata: Metadata = { title: "Materi | Medalis" };

export default function Halaman() {
  return <DaftarMateri />;
}
