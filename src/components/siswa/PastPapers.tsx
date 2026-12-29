"use client";

import { Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BlokIkon } from "@/components/ui/BlokIkon";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { Segera } from "@/components/ui/Segera";
import { gayaTahap } from "@/data/tahap";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";
import { BelumAda, TanpaTarget } from "./BelumAda";
import { Judul } from "./Judul";

const arsip = [
  { tahun: "2026", tahap: "Kabupaten/Kota", format: "20 soal, 120 menit" },
  { tahun: "2026", tahap: "Provinsi", format: "25 soal, 150 menit", terkunci: true },
  { tahun: "2025", tahap: "Kabupaten/Kota", format: "20 soal, 120 menit" },
];

export function PastPapers() {
  const t = targetAktif(useKeadaan());
  const [saring, setSaring] = useState("Semua tahap");
  if (!t) return <TanpaTarget />;
  if (!t.materiAda) return <><Judul judul={`Past papers ${t.nama}`} /><BelumAda judul="Arsip soal belum diisi" teks={`Contoh arsip baru dibuat untuk OSN Matematika. Soal ${t.nama} menyusul.`} href="/ringkasan" tombol="Kembali ke Ringkasan" /></>;
  const daftar = arsip.filter((a) => saring === "Semua tahap" || a.tahap === saring);
  return (
    <>
      <Judul judul={`Past papers ${t.nama}`}>
        <PilPilihan label="Saring tahap" pilihan={["Semua tahap", "Kabupaten/Kota", "Provinsi"].map((nilai) => ({ nilai, ikon: gayaTahap[nilai]?.ikon }))} dipilih={saring} onPilih={setSaring} />
      </Judul>
      {[...new Set(daftar.map((a) => a.tahun))].map((tahun, n) => (
        <section key={tahun} className={n ? "" : "!mt-8"} {...gerak({ y: 20, tunda: 60 + n * 80, lama: 450 })}>
          <h2 className="mb-3 text-lg font-semibold">{tahun}</h2>
          <ul className="space-y-3">
            {daftar.filter((a) => a.tahun === tahun).map((a) => (
              <li key={a.tahap} className="kartu group/kartu flex items-stretch overflow-hidden shadow-angkat">
                <BlokIkon {...gayaTahap[a.tahap]} />
                <div className="flex flex-1 flex-wrap items-center gap-x-3 gap-y-1 py-3.5 pl-3 pr-4 sm:pr-5">
                <div className="min-w-[130px] flex-1"><h3 className="font-semibold">{a.tahap}</h3><p className="mt-1 text-kecil text-muted">{a.format}</p></div>
                {a.terkunci
                  ? <Link href="/paket" className="flex min-h-11 items-center gap-2 text-kecil font-semibold text-primary underline"><Lock aria-hidden size={16} />Buka dengan Premium</Link>
                  : <div className="flex items-center gap-3 max-sm:-ml-2"><Segera pesan="Pembahasan arsip ini belum diisi." className="min-h-11 px-2 text-kecil font-semibold text-primary hover:underline">Pelajari</Segera><Segera pesan="Soal arsip ini belum diisi." className="tombol-sekunder">Kerjakan</Segera></div>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
