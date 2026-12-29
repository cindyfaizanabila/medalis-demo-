"use client";

import Link from "next/link";
import { useKeadaan } from "@/lib/keadaan";

/** Tombol di akhir modul. Menekannya berarti modul ini sudah dibaca sampai bawah, jadi langsung dihitung selesai. Tanpa `lanjut` (modul terakhir), kembali ke daftar materi. */
export function LanjutModul({ slug, lanjut }: { slug: string; lanjut?: string }) {
  const { modulDibaca, ubah } = useKeadaan();
  const selesai = () => { if (!modulDibaca.includes(slug)) ubah({ modulDibaca: [...modulDibaca, slug] }); };
  return <Link href={lanjut ? `/materi/${lanjut}` : "/materi"} onClick={selesai} className="tombol-sekunder">{lanjut ? "Berikutnya" : "Selesai"}</Link>;
}
