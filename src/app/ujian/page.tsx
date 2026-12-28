import type { Metadata } from "next";
import { Ujian } from "@/components/ujian/Ujian";

export const metadata: Metadata = { title: "Ujian | Medalis" };

export default function Halaman() {
  return <Ujian />;
}
