import type { Metadata } from "next";
import { TutorUmum } from "@/components/siswa/TutorUmum";

export const metadata: Metadata = { title: "Tutor Olimpix | Medalis" };

export default function Halaman() {
  return <TutorUmum />;
}
