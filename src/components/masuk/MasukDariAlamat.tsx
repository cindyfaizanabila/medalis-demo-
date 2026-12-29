"use client";

import { useSearchParams } from "next/navigation";
import { cariLomba } from "@/data/daftar-lomba";
import { FormMasuk } from "./FormMasuk";

/** Membaca ?lomba, ?bidang, dan ?baru di browser, karena di GitHub Pages tidak ada server yang membacanya. */
export function MasukDariAlamat() {
  const alamat = useSearchParams();
  const l = cariLomba(alamat.get("lomba") ?? "");
  // Akun baru tanpa lomba pilihan disambut dulu di dashboard.
  const pilih = l ? `/pilih-lomba?lomba=${l.slug}&bidang=${encodeURIComponent(alamat.get("bidang") ?? "")}` : "/dashboard";
  const awalDaftar = !!l || alamat.has("baru");
  return <FormMasuk key={String(awalDaftar)} awalDaftar={awalDaftar} tujuanDaftar={pilih} lomba={l?.edisi} />;
}
