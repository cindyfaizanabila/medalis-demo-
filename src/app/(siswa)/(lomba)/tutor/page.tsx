import type { Metadata } from "next";
import { Tutor } from "@/components/siswa/Tutor";

export const metadata: Metadata = { title: "Tutor Olimpix | Medalis" };

export default function Halaman() {
  return <Tutor />;
}
