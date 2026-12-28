import type { Metadata } from "next";
import { PilihLomba } from "@/components/siswa/PilihLomba";
import { cariLomba } from "@/data/daftar-lomba";

export const metadata: Metadata = { title: "Pilih Lomba | Medalis" };

export default async function Halaman({ searchParams }: { searchParams: Promise<{ lomba?: string; bidang?: string }> }) {
  const { lomba, bidang } = await searchParams;
  const l = typeof lomba === "string" ? cariLomba(lomba) : undefined;
  return <PilihLomba awal={l && !l.selesai ? { slug: l.slug, bidang: l.bidang.find((b) => b === bidang) ?? l.bidang[0] } : undefined} />;
}
