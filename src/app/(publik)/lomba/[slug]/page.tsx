import type { Metadata } from "next";
import { DetailLomba } from "@/components/publik/DetailLomba";
import { cariLomba, daftarLomba } from "@/data/daftar-lomba";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => daftarLomba.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = cariLomba((await params).slug);
  return { title: `Persiapan ${l?.judul} | Medalis`, description: l?.deskripsi };
}

export default async function Halaman({ params }: Props) {
  return <DetailLomba slug={(await params).slug} />;
}
