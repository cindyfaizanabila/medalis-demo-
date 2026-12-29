"use client";

import { useSearchParams } from "next/navigation";
import { cariLomba } from "@/data/daftar-lomba";
import { PilihLomba } from "./PilihLomba";

/** Membaca ?lomba dan ?bidang di browser, karena di GitHub Pages tidak ada server yang membacanya. */
export function PilihLombaDariAlamat() {
  const alamat = useSearchParams();
  const l = cariLomba(alamat.get("lomba") ?? "");
  const bidang = alamat.get("bidang");
  return <PilihLomba awal={l && !l.selesai ? { slug: l.slug, bidang: l.bidang.find((b) => b === bidang) ?? l.bidang[0] } : undefined} />;
}
