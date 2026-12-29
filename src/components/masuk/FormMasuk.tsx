"use client";

import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { TANPA_KELAS } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { PanggungMasuk } from "./PanggungMasuk";

const LogoGoogle = () => (
  <svg aria-hidden viewBox="0 0 48 48" className="size-5">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

/** Halaman masuk dan daftar. Keduanya memakai akun Google; yang berbeda hanya halaman sesudahnya. */
export function FormMasuk({ awalDaftar, tujuanDaftar, lomba }: { awalDaftar: boolean; tujuanDaftar: string; lomba?: string }) {
  const router = useRouter();
  const { ubah } = useKeadaan();
  const [daftar, setDaftar] = useState(awalDaftar);
  const [proses, setProses] = useState(false);
  const jeda = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(jeda.current), []);
  const tujuan = daftar ? tujuanDaftar : "/dashboard";
  // Tiruan jeda membuka jendela Google.
  const masuk = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (proses) return;
    setProses(true);
    // Akun baru mulai dari kosong: kelas dan lombanya dipilih sesudah ini.
    if (daftar) ubah({ kelas: TANPA_KELAS, target: [], aktif: "", latihan: null, ujian: null, hasil: null, modulDibaca: [], obrolan: [] });
    jeda.current = setTimeout(() => router.push(tujuan), 900);
  };
  const langkah = ["Masuk Google", lomba ? "Atur target" : "Pilih lomba", "Mulai latihan"];

  return (
    <main className="relative grid min-h-dvh bg-surface max-lg:grid-rows-[auto_1fr] lg:grid-cols-[56fr_44fr]">
      <Link href="/" className="absolute left-2 top-2 z-20 inline-flex min-h-12 items-center gap-1 rounded-full px-3 text-sm font-semibold text-ink hover:underline sm:left-4 sm:top-4 lg:left-[calc(56%*.09-16px)] lg:top-6"><ChevronLeft aria-hidden size={18} strokeWidth={2.5} />Beranda</Link>
      <PanggungMasuk judul={daftar ? "Mulai siapkan lombamu hari ini" : "Lanjutkan latihanmu"} semangat={proses} />

      <div className="relative z-10 -mt-7 grid place-items-center rounded-t-[28px] bg-surface px-6 pb-8 pt-8 lg:mt-0 lg:rounded-none lg:px-10">
        <div className="w-full max-w-[400px]">
          <p className="hidden items-center gap-2 text-xl font-bold lg:flex" {...gerak({ y: 16, tunda: 100 })}><img src="/assets/logo.svg" alt="" width={36} height={36} /><Medalis /></p>
          <h1 className="text-[28px] font-bold leading-tight tracking-[-.01em] lg:mt-9 lg:text-[34px]" {...gerak({ y: 16, tunda: 160 })}>{daftar ? "Daftar di" : "Masuk ke"} <Medalis /></h1>

          <div role="group" aria-label="Masuk atau daftar" className="relative mt-7 grid grid-cols-2 rounded-full bg-navy-soft p-1" {...gerak({ y: 16, tunda: 280 })}>
            <span aria-hidden className={`absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-surface [box-shadow:0_2px_8px_rgba(15,27,51,.14)] transition-transform duration-500 [transition-timing-function:var(--pegas)] ${daftar ? "translate-x-full" : ""}`} />
            {([["Masuk", false], ["Daftar", true]] as const).map(([nama, nilai]) => <button key={nama} type="button" disabled={proses} aria-pressed={daftar === nilai} onClick={() => setDaftar(nilai)} className={`relative min-h-11 rounded-full text-sm font-bold transition-colors ${daftar === nilai ? "text-ink" : "text-muted hover:text-ink"}`}>{nama}</button>)}
          </div>

          <div {...gerak({ y: 16, tunda: 340 })}>
            <Link href={tujuan} onClick={masuk} aria-disabled={proses} className="tombol-utama mt-4 !min-h-14 w-full !text-base">
              <span className={`relative grid size-8 place-items-center rounded-full bg-white ${proses ? "cincin-proses" : ""}`}><LogoGoogle /></span>
              <span aria-live="polite">{proses ? "Membuka akunmu..." : daftar ? "Daftar dengan Google" : "Masuk dengan Google"}</span>
            </Link>
          </div>

          {/* Kedua isi menempati sel yang sama, supaya tinggi halaman tidak berubah saat berganti. */}
          <div className="mt-6 grid [&>*]:[grid-area:1/1]" {...gerak({ y: 16, tunda: 400 })}>
            <div inert={daftar} className={`flex flex-col justify-center rounded-2xl bg-navy-soft px-5 py-4 text-sm transition-[opacity,translate] duration-300 ${daftar ? "-translate-x-4 opacity-0" : ""}`}>
              <p className="font-bold">Baru pertama kali?</p><p className="mt-1">Akunmu dibuat otomatis saat pertama kali masuk dengan Google.</p>
            </div>
            <ol inert={!daftar} aria-label="Langkah setelah daftar" className={`relative grid grid-cols-3 content-center text-center transition-[opacity,translate] duration-300 ${daftar ? "" : "translate-x-4 opacity-0"}`}>
              <li aria-hidden className="absolute left-[16.66%] right-[16.66%] top-1/2 -mt-[19px] h-[3px] rounded-full bg-line"><span className={`block h-full origin-left rounded-full bg-gold transition-transform duration-700 ease-out ${daftar ? "scale-x-100 delay-200" : "scale-x-0"}`} /></li>
              {langkah.map((nama, i) => <li key={nama} className="relative flex h-[84px] flex-col items-center gap-2"><span className={`mt-1.5 grid size-9 place-items-center rounded-full border-[3px] border-surface text-sm font-bold transition-[scale,background-color] duration-500 [transition-timing-function:var(--pegas)] ${daftar ? "bg-gold" : "scale-50 bg-line"}`} style={{ transitionDelay: daftar ? `${150 + i * 220}ms` : "0ms" }}>{i + 1}</span><span className="text-kecil font-medium">{nama}</span></li>)}
            </ol>
          </div>

          <p className="mt-6 text-kecil text-muted" {...gerak({ y: 16, tunda: 460 })}>Dengan melanjutkan, kamu menyetujui Syarat Layanan dan Kebijakan Privasi Medalis.</p>
          <p className="mt-4 text-kecil text-muted" {...gerak({ y: 16, tunda: 520 })}><span className="tag mr-2">Contoh</span>Belum terhubung ke Google.</p>
        </div>
      </div>
    </main>
  );
}
