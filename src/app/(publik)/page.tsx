import { AjakanPaket } from "@/components/publik/AjakanPaket";
import { Berita } from "@/components/publik/Berita";
import { Faq } from "@/components/publik/Faq";
import { Fitur } from "@/components/publik/Fitur";
import { Hero } from "@/components/publik/Hero";
import { PaketPopuler } from "@/components/publik/PaketPopuler";
import { Testimoni } from "@/components/publik/Testimoni";

export default function Landing() {
  return (
    <div className="-mt-[104px]">
      <Hero />
      <PaketPopuler />
      <Fitur />
      <Berita />
      <Testimoni />
      <AjakanPaket />
      <Faq />
    </div>
  );
}
