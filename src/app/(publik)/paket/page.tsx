import type { Metadata } from "next";
import { Faq } from "@/components/publik/Faq";
import { PaketBelajar } from "@/components/publik/PaketBelajar";

export const metadata: Metadata = { title: "Paket Belajar | Medalis" };

export default function Halaman() {
  return <><PaketBelajar /><div className="pb-10"><Faq konsultasi /></div></>;
}
