"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { anakKecil } from "@/data/anak";
import type { Saring } from "@/data/daftar-lomba";
import type { Jawaban } from "@/data/ujian";
import type { Obrolan } from "@/data/tutor";
import { KUNCI } from "./kunci";

export type Target = { slug: string; bidang: string };
export type Ujian = { mulai: number; jawaban: Jawaban; ragu: number[]; nomor: number; langgar: number };
export type Keadaan = {
  saring: Saring;
  /** Pilihan saring sudah pernah dibuka sendiri di halaman depan, jadi tidak muncul lagi. */
  saringTampil: boolean;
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
  /** Slug modul yang sudah dibaca sampai akhir. */
  modulDibaca: string[];
  /** Akun orang tua (TK sampai SD kelas 3): anak, lomba yang dimainkan, lomba yang diikuti, bintang tiap level, dan kunci Mode Anak. */
  namaAnak: string; lombaAnak: string; lombaAnakIkut: string[]; bintangAnak: Record<string, number[]>; kodeBunda: string; modeAnak: boolean;
  /** Percakapan di halaman Tutor Olimpix umum, terbaru di atas. */
  obrolan: Obrolan[];
  /** Mode gelap untuk halaman siswa. */
  gelap: boolean;
  /** Sidebar layar lebar diciutkan menjadi ikon saja. */
  ciut: boolean;
  /** Profil dan pengingat dari halaman Pengaturan. */
  nama: string; email: string; sekolah: string; ingatBelajar: boolean; ingatLomba: boolean;
};

export const LAMA_UJIAN = 120 * 60;
export const awal: Keadaan = {
  saring: { jenjang: "SMP", kelas: "Semua kelas" }, saringTampil: false,
  kelas: { jenjang: "SMP", kelas: "Kelas 8" },
  target: [{ slug: "osn", bidang: "Matematika" }, { slug: "kmnr", bidang: "Matematika" }],
  aktif: "osn", latihan: null, ujian: null, hasil: null, modulDibaca: [], obrolan: [],
  namaAnak: "Nala", lombaAnak: "matematika", lombaAnakIkut: ["matematika", "logika"], bintangAnak: { matematika: [3, 2] }, kodeBunda: "", modeAnak: false,
  gelap: false, ciut: false,
  nama: "Raka", email: "raka@contoh.id", sekolah: "", ingatBelajar: true, ingatLomba: true,
};

/** `tanya`: pertanyaan ke tutor yang sudah dipakai. Tidak disimpan, jadi contoh ini penuh lagi setelah dimuat ulang. */
type Nilai = Keadaan & { siap: boolean; tanya: number; tambahTanya: () => void; ubah: (isi: Partial<Keadaan>) => void; kumpulkan: () => void };
const Konteks = createContext<Nilai | null>(null);

export const sisaDetik = (u: Ujian) => Math.max(0, LAMA_UJIAN - Math.floor((Date.now() - u.mulai) / 1000));

/** Menyimpan data contoh siswa di browser ini saja. */
export function PenyediaKeadaan({ children }: { children: React.ReactNode }) {
  const [k, setK] = useState<Keadaan>(awal);
  const [siap, setSiap] = useState(false);
  const [tanya, setTanya] = useState(0);
  const tambahTanya = useCallback(() => setTanya((n) => n + 1), []);

  useEffect(() => {
    try {
      const simpanan = localStorage.getItem(KUNCI);
      if (simpanan) setK({ ...awal, ...JSON.parse(simpanan) });
    } catch { /* penyimpanan ditolak browser: pakai data awal */ }
    setSiap(true);
    // Tab lain ikut berubah, jadi Mode Anak tidak bisa dilewati lewat tab yang sudah terbuka.
    const samakan = (e: StorageEvent) => { if (e.key === KUNCI && e.newValue) setK({ ...awal, ...JSON.parse(e.newValue) }); };
    window.addEventListener("storage", samakan);
    return () => window.removeEventListener("storage", samakan);
  }, []);
  useEffect(() => {
    if (!siap) return;
    try { localStorage.setItem(KUNCI, JSON.stringify(k)); } catch {
      // Penyimpanan penuh: simpan percakapannya tanpa isi gambar supaya data lain tetap aman.
      try { localStorage.setItem(KUNCI, JSON.stringify(k, (kunci, isi) => (kunci === "gambar" ? "" : isi))); } catch { /* penyimpanan ditolak browser */ }
    }
  }, [k, siap]);
  useEffect(() => { if (siap) document.documentElement.dataset.tema = k.gelap ? "gelap" : "terang"; }, [k.gelap, siap]);
  useEffect(() => { if (siap) document.documentElement.dataset.sidebar = k.ciut ? "ciut" : "lebar"; }, [k.ciut, siap]);

  useEffect(() => { if (siap) document.documentElement.toggleAttribute("data-bunda", anakKecil(k.kelas)); }, [k.kelas, siap]);

  const ubah = useCallback((isi: Partial<Keadaan>) => setK((lama) => ({ ...lama, ...isi })), []);
  const kumpulkan = useCallback(() => setK((lama) =>
    lama.ujian ? { ...lama, ujian: null, hasil: { jawaban: lama.ujian.jawaban, ragu: lama.ujian.ragu } } : lama), []);

  const nilai = useMemo(() => ({ ...k, siap, tanya, tambahTanya, ubah, kumpulkan }), [k, siap, tanya, tambahTanya, ubah, kumpulkan]);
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
