"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { KotakCari } from "@/components/ui/KotakCari";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { Segera } from "@/components/ui/Segera";
import { cariLomba, namaTarget, saringLomba, teksKelas } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan, type Target } from "@/lib/keadaan";
import { KelasKosong } from "./KelasKosong";
import { PilihKelas } from "./PilihKelas";
import { BATAS_TARGET } from "./LombaTarget";

/** Hanya untuk akun baru. Lomba yang dibuka sebelum login sudah terpilih. */
export function PilihLomba({ awal }: { awal?: Target }) {
  const { ubah, kelas } = useKeadaan();
  const router = useRouter();
  const [cari, setCari] = useState("");
  const [pilihan, setPilihan] = useState<Target[]>(awal ? [awal] : []);
  // Lomba yang tidak cocok dengan kelasnya tidak ikut terpilih.
  const [kelasLama, setKelasLama] = useState(kelas);
  if (kelas !== kelasLama) { setKelasLama(kelas); setPilihan((p) => p.filter((x) => saringLomba(kelas).some((l) => l.slug === x.slug))); }
  const daftar = saringLomba(kelas, cari).filter((l) => !l.selesai);
  const nama = pilihan.map((p) => namaTarget(cariLomba(p.slug)!, p.bidang));
  const alih = (slug: string, bidang: string) => setPilihan((p) => (p.some((x) => x.slug === slug) ? p.filter((x) => x.slug !== slug) : p.length < BATAS_TARGET ? [...p, { slug, bidang }] : p));
  const lanjut = (target: Target[], ke: string) => { ubah({ target, aktif: target[0]?.slug ?? "", latihan: null, ujian: null, hasil: null }); router.push(ke); };

  return (
    <div className="ringkas flex min-h-dvh flex-col">
      <header className="border-b border-line bg-surface"><div className="mx-auto flex h-[58px] max-w-[1028px] items-center justify-between px-4"><Link href="/" className="flex items-center gap-2 text-lg font-bold"><img src="/assets/logo.svg" alt="" width={30} height={30} /><Medalis /></Link><Link href="/dashboard" className="flex min-h-11 items-center font-semibold text-primary hover:underline">Ke Dashboard</Link></div></header>
      <main className="mx-auto w-full max-w-[1028px] flex-1 px-4 pb-12 pt-9">
        <div className="relative z-10" {...gerak({ y: 8, lama: 350 })}>
          <h1 className="text-2xl font-bold leading-tight lg:text-[28px]">Lomba apa yang mau kamu ikuti?</h1>
          <div className="mt-5 flex flex-wrap items-end gap-4">
            <div className="relative z-10 max-sm:w-full"><p className="mb-2 text-kecil text-muted">Jenjang dan kelasmu</p><PilihKelas emas /></div>
            <KotakCari nilai={cari} onUbah={setCari} />
          </div>
        </div>
        <ul className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {daftar.map((l, i) => {
            const p = pilihan.find((x) => x.slug === l.slug);
            const penuh = !p && pilihan.length >= BATAS_TARGET;
            return (
              <li key={l.slug} className={`rounded-2xl border-[1.5px] bg-surface transition-colors duration-200 ${p ? "border-primary" : penuh ? "border-line" : "border-line hover:bg-bg"} ${penuh ? "opacity-50" : ""}`} {...gerak({ y: 8, tunda: i * 30, lama: 350 })}>
                <button type="button" role="checkbox" aria-checked={!!p} disabled={penuh} onClick={() => alih(l.slug, l.bidang[0])} className="flex w-full gap-3 p-4 text-left active:!scale-100 disabled:cursor-not-allowed">
                  <LogoLomba lomba={l} className="size-10 rounded-xl" tanpaLogo="bg-navy-soft text-primary" />
                  <span className="flex-1"><strong className="block text-base font-semibold">{l.nama}</strong><span className="mt-0.5 block text-kecil text-muted">{l.penyelenggara}<br />Untuk {teksKelas(l)}</span><span className="mt-2 block text-kecil font-semibold">{l.status}</span></span>
                  <span aria-hidden className={`grid size-5 shrink-0 place-items-center rounded-md border-[1.5px] border-primary transition-colors duration-200 ${p ? "bg-primary text-on-dark" : ""}`}>{p && <Check size={14} strokeWidth={3} />}</span>
                </button>
                {l.bidang.length > 1 && (
                  <div inert={!p} className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${p ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0"}`}><div className="overflow-hidden px-4"><div className="border-t border-line pb-4 pt-3.5">
                    <h2 className="mb-2.5 text-kecil font-semibold">Pilih satu bidang untuk difokuskan</h2>
                    <PilPilihan label={`Bidang ${l.kode}`} gaya="garis" pilihan={l.bidang.map((nilai) => ({ nilai }))} dipilih={p?.bidang ?? l.bidang[0]} onPilih={(bidang) => setPilihan((x) => x.map((y) => (y.slug === l.slug ? { ...y, bidang } : y)))} />
                    <p className="mt-2.5 text-kecil text-muted">Materi, latihan, dan tryout mengikuti bidang ini. Bisa diganti nanti.</p>
                  </div></div></div>
                )}
              </li>
            );
          })}
        </ul>
        {!daftar.length && (cari ? <p>Tidak ada lomba yang cocok dengan “{cari}”.</p> : <KelasKosong kelas={kelas} />)}
        <p className="mt-6">Lomba yang kamu cari tidak ada? <Segera pesan="Formulir usulan lomba belum dibuat." className="ml-1 min-h-11 font-bold text-primary hover:underline">Usulkan lomba</Segera></p>
      </main>
      <footer className="sticky bottom-0 z-10 border-t border-line bg-surface">
        <div className="mx-auto flex min-h-16 max-w-[1028px] flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <p aria-live="polite" className="font-semibold">{pilihan.length ? <>{pilihan.length} dari {BATAS_TARGET} lomba dipilih<span className="block text-kecil font-normal text-muted">{nama.join(", ")}</span></> : `Pilih sampai ${BATAS_TARGET} lomba`}</p>
          <div className="flex gap-3">
            {!pilihan.length && <button type="button" className="tombol-sekunder" onClick={() => lanjut([], "/dashboard")}>Lewati</button>}
            {!kelas.jenjang && pilihan.length > 0 && <p className="self-center text-muted">Pilih kelasmu dulu</p>}
            <button type="button" className="tombol-utama" disabled={!pilihan.length || !kelas.jenjang} onClick={() => lanjut(pilihan, "/ringkasan")}>Mulai Persiapan {nama.length === 1 && nama[0]}</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
