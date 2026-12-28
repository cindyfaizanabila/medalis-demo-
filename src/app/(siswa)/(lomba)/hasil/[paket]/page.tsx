import type { Metadata } from "next";
import { HasilTryout } from "@/components/siswa/HasilTryout";

type Props = { params: Promise<{ paket: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => [{ paket: "1" }, { paket: "2" }];
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `Hasil Tryout Paket ${(await params).paket} | Medalis` });

export default async function Halaman({ params }: Props) {
  return <HasilTryout paket={(await params).paket as "1" | "2"} />;
}
