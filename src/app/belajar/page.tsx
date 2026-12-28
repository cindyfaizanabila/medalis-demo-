import type { Metadata } from "next";
import { PetaBelajar } from "@/components/belajar/PetaBelajar";

export const metadata: Metadata = { title: "Peta Belajar | Medalis" };

export default function Halaman() {
  return <PetaBelajar />;
}
