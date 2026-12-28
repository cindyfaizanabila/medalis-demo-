import type { Metadata } from "next";
import { JelajahLomba } from "@/components/siswa/JelajahLomba";

export const metadata: Metadata = { title: "Jelajah Lomba | Medalis" };

export default function Halaman() {
  return <JelajahLomba />;
}
