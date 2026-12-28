import type { Metadata } from "next";
import { PastPapers } from "@/components/siswa/PastPapers";

export const metadata: Metadata = { title: "Past Papers | Medalis" };

export default function Halaman() {
  return <PastPapers />;
}
