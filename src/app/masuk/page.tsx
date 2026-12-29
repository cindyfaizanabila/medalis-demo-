import type { Metadata } from "next";
import { FormMasuk } from "@/components/masuk/FormMasuk";
import { cariLomba } from "@/data/daftar-lomba";

export const metadata: Metadata = { title: "Masuk | Medalis" };

// Login masih tiruan: tidak ada akun yang dibuat.
export default async function Masuk({ searchParams }: { searchParams: Promise<{ lomba?: string; bidang?: string; baru?: string }> }) {
  const { lomba, bidang, baru } = await searchParams;
  const l = typeof lomba === "string" ? cariLomba(lomba) : undefined;
  // Akun baru tanpa lomba pilihan disambut dulu di dashboard.
  const pilih = l ? `/pilih-lomba?lomba=${l.slug}&bidang=${encodeURIComponent(bidang ?? "")}` : "/dashboard";
  const awalDaftar = !!l || baru !== undefined;
  return <FormMasuk key={String(awalDaftar)} awalDaftar={awalDaftar} tujuanDaftar={pilih} lomba={l?.edisi} />;
}
