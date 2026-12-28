"use client";

import Link from "next/link";
import { useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { DialogJenjang } from "@/components/publik/DialogJenjang";
import { KotakCari } from "@/components/ui/KotakCari";
import { saringLomba, teksSaring } from "@/data/daftar-lomba";
import { useKeadaan } from "@/lib/keadaan";
import { gerak } from "@/lib/gerak";
import { KalenderLomba } from "./KalenderLomba";
import { KartuLomba } from "./KartuLomba";

export function DaftarLomba() {
  const { saring } = useKeadaan();
  const [cari, setCari] = useState("");
  const lomba = saringLomba(saring, cari);
  const untuk = teksSaring(saring);

  return (
    <div className="mx-auto max-w-[1028px] px-4 pt-3">
      <h1 className="text-[26px] font-bold text-gold-text" {...gerak({ x: -60 })}>Daftar Lomba</h1>
      <div className="mt-5 flex flex-col gap-4 sm:flex-row" {...gerak({ y: 26, tunda: 120 })}>
        <div>
          <p className="mb-2 text-kecil text-muted">Jenjang dan kelas</p>
          <DialogJenjang lengkap />
        </div>
        <KotakCari nilai={cari} onUbah={setCari} />
      </div>
      <p aria-live="polite" className="mt-4 text-kecil text-muted">{lomba.length} lomba untuk {untuk} <span className="tag ml-2">Contoh</span></p>

      {lomba.length > 0 ? (
        <ul className="mt-12 grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {lomba.map((l, i) => (
            <li key={l.slug} {...gerak({ y: 70, s: 0.8, tunda: 200 + (i % 3) * 110, lama: 900, pegas: true })}>
              <KartuLomba lomba={l} href={`/lomba/${l.slug}`} tombol="Lihat Persiapan" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="kartu mt-10 p-8 text-center">
          <h2 className="text-xl font-semibold">Tidak ada lomba yang cocok</h2>
          <p className="mt-2 text-muted">{cari ? "Coba kata lain, atau ganti jenjang dan kelas." : saring.jenjang === "TK" ? "Untuk TK sampai SD kelas 3, mulai dari permainan di Peta Belajar." : `Daftar lomba untuk ${untuk} belum diisi. Coba SMP.`}</p>
          {!cari && saring.jenjang === "TK" && <Link href="/belajar" className="tombol-utama mt-4">Buka Peta Belajar untuk TK</Link>}
          {cari && <button type="button" onClick={() => setCari("")} className="tombol-sekunder mt-4">Hapus pencarian</button>}
        </div>
      )}

      <div data-adegan className="mt-16"><div {...gerak({ y: 60, lama: 800 })}>
        <KalenderLomba lomba={lomba} judul={`Kalender Lomba ${untuk}`} />
      </div></div>

      <div data-adegan className="mb-20 mt-12">
        <section className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] border border-line bg-navy-soft p-6" {...gerak({ y: 50 })}>
          <div>
            <h2 className="text-lg font-semibold">Lomba yang kamu cari belum ada?</h2>
            <p className="mt-1.5 max-w-[600px] text-sm text-muted">Masuk, lalu usulkan lomba itu. <Medalis /> tidak mendaftarkanmu ke lomba, hanya membantu persiapannya.</p>
          </div>
          <Link href="/masuk" className="tombol-utama">Usulkan lomba</Link>
        </section>
      </div>
    </div>
  );
}
