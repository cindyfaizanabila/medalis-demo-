"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Saring } from "@/data/daftar-lomba";
import type { Jawaban } from "@/data/ujian";
import { KUNCI } from "./kunci";

export type Target = { slug: string; bidang: string };
export type Ujian = { mulai: number; jawaban: Jawaban; ragu: number[]; nomor: number; langgar: number };
export type Keadaan = {
  saring: Saring;
  /** Jenjang dan kelas siswa yang sedang masuk. */
  kelas: Saring;
  target: Target[];
  aktif: string;
  /** Hasil latihan Kombinatorika terakhir. */
  latihan: { benar: number; total: number; akhir: number } | null;
  /** Tryout Paket 2 yang sedang berjalan. */
  ujian: Ujian | null;
  /** Jawaban Paket 2 yang sudah dikumpulkan. */
  hasil: { jawaban: Jawaban; ragu: number[] } | null;
  /** Bintang permainan Pola di mode TK. */
  bintangPola: number;
  /** Mode gelap untuk halaman siswa. */
  gelap: boolean;
};

export const LAMA_UJIAN = 120 * 60;
export const awal: Keadaan = {
  saring: { jenjang: "SMP", kelas: "Semua kelas" },
  kelas: { jenjang: "SMP", kelas: "Kelas 8" },
  target: [{ slug: "osn", bidang: "Matematika" }, { slug: "kmnr", bidang: "Matematika" }],
  aktif: "osn", latihan: null, ujian: null, hasil: null, bintangPola: 0, gelap: false,
};

type Nilai = Keadaan & { siap: boolean; ubah: (isi: Partial<Keadaan>) => void; kumpulkan: () => void };
const Konteks = createContext<Nilai | null>(null);

export const sisaDetik = (u: Ujian) => Math.max(0, LAMA_UJIAN - Math.floor((Date.now() - u.mulai) / 1000));

/** Menyimpan data contoh siswa di browser ini saja. */
export function PenyediaKeadaan({ children }: { children: React.ReactNode }) {
  const [k, setK] = useState<Keadaan>(awal);
  const [siap, setSiap] = useState(false);

  useEffect(() => {
    try {
      const simpanan = localStorage.getItem(KUNCI);
      if (simpanan) setK({ ...awal, ...JSON.parse(simpanan) });
    } catch { /* penyimpanan ditolak browser: pakai data awal */ }
    setSiap(true);
  }, []);
  useEffect(() => {
    if (!siap) return;
    try { localStorage.setItem(KUNCI, JSON.stringify(k)); } catch { /* abaikan */ }
  }, [k, siap]);
  useEffect(() => { if (siap) document.documentElement.dataset.tema = k.gelap ? "gelap" : "terang"; }, [k.gelap, siap]);

  const ubah = useCallback((isi: Partial<Keadaan>) => setK((lama) => ({ ...lama, ...isi })), []);
  const kumpulkan = useCallback(() => setK((lama) =>
    lama.ujian ? { ...lama, ujian: null, hasil: { jawaban: lama.ujian.jawaban, ragu: lama.ujian.ragu } } : lama), []);

  const nilai = useMemo(() => ({ ...k, siap, ubah, kumpulkan }), [k, siap, ubah, kumpulkan]);
  return <Konteks.Provider value={nilai}>{children}</Konteks.Provider>;
}

export function useKeadaan() {
  const n = useContext(Konteks);
  if (!n) throw new Error("useKeadaan harus di dalam PenyediaKeadaan");
  return n;
}

/** Sisa waktu tryout dalam detik. Tryout dikumpulkan sendiri saat waktunya habis. */
export function useSisaWaktu() {
  const { ujian, kumpulkan } = useKeadaan();
  const [sisa, setSisa] = useState<number | null>(null);
  useEffect(() => {
    if (!ujian) { setSisa(null); return; }
    const hitung = () => {
      const s = sisaDetik(ujian);
      setSisa(s);
      if (s === 0) kumpulkan();
    };
    hitung();
    const t = setInterval(hitung, 1000);
    return () => clearInterval(t);
  }, [ujian, kumpulkan]);
  return sisa;
}
