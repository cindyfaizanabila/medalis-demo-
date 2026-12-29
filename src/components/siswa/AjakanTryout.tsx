"use client";

import { jawabanPaket1, nilai } from "@/data/ujian";
import { useKeadaan } from "@/lib/keadaan";
import { useTryoutBerjalan } from "./BannerLatihan";
import { PanelAjakan } from "./PanelAjakan";

const JUMLAH_PAKET = 8; // sama dengan DaftarTryout

/** Ajakan tryout di ringkasan. Contoh soalnya baru ada untuk OSN Matematika. */
export function AjakanTryout() {
  const { hasil } = useKeadaan();
  const berjalan = useTryoutBerjalan();
  const selesai = hasil ? 2 : 1;
  const skor = nilai(hasil?.jawaban ?? jawabanPaket1).skor;
  return (
    <PanelAjakan
      isi={berjalan ?? {
        judul: hasil ? "Tryout Paket 2 selesai, siap coba lagi?" : "Ayo kerjakan Tryout Paket 2!",
        label: "Tryout yang sudah kamu kerjakan", persen: (selesai / JUMLAH_PAKET) * 100, angka: `${selesai}`, kanan: `dari ${JUMLAH_PAKET} paket`,
        tombol: hasil ? "Lihat Tryout" : "Kerjakan Tryout", href: "/tryout",
      }}
      kotak={[{ besar: `${skor}`, bawah: `skor Paket ${selesai}` }]} />
  );
}
