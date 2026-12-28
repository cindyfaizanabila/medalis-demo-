import type { Metadata } from "next";
import { DetailTarget } from "@/components/siswa/DetailTarget";
import { cariLomba, daftarLomba } from "@/data/daftar-lomba";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => daftarLomba.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `${cariLomba((await params).slug)?.edisi} | Medalis` });

export default async function Halaman({ params }: Props) {
  return <DetailTarget slug={(await params).slug} />;
}
