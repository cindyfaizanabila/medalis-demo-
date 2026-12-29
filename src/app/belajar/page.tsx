import type { Metadata } from "next";
import { ModeAnak } from "@/components/belajar/ModeAnak";

export const metadata: Metadata = { title: "Peta Lomba Anak | Medalis" };

export default function Halaman() {
  return <ModeAnak />;
}
