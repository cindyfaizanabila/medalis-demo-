"use client";

import { Delete, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { useKeadaan } from "@/lib/keadaan";

const BATAS_SALAH = 5, JEDA = 30;

/** Papan angka untuk kode 4 angka. `onIsi` mengembalikan pesan kalau kodenya ditolak. */
function PapanKode({ judul, teks, onIsi, onTutup, mati }: { judul: string; teks: string; onIsi: (kode: string) => string | void; onTutup: () => void; mati?: string }) {
  const [kode, setKode] = useState("");
  const [pesan, setPesan] = useState("");
  const [goyang, setGoyang] = useState(0);
  const tekan = (a: string) => {
    if (mati || kode.length >= 4) return;
    const baru = kode + a;
    setPesan("");
    setKode(baru);
    // Titik keempat sempat terlihat dulu.
    if (baru.length === 4) setTimeout(() => { const p = onIsi(baru); setKode(""); if (p) { setPesan(p); setGoyang((g) => g + 1); } }, 180);
  };
  const papan = useRef(tekan);
  papan.current = tekan;
  useEffect(() => {
    const ketik = (e: KeyboardEvent) => { if (/^\d$/.test(e.key)) papan.current(e.key); if (e.key === "Backspace") setKode((k) => k.slice(0, -1)); };
    document.addEventListener("keydown", ketik);
    return () => document.removeEventListener("keydown", ketik);
  }, []);
  const tombol = "grid h-14 place-items-center rounded-2xl bg-navy-soft text-xl font-bold text-primary hover:brightness-95 disabled:opacity-40";
  return (
    <div className="p-6 text-center">
      <div className="flex justify-end"><button type="button" aria-label="Tutup" onClick={onTutup} className="-mr-3 -mt-3 grid size-12 place-items-center"><X aria-hidden size={22} /></button></div>
      <h2 id="judul-kode" className="text-xl font-bold">{judul}</h2>
      <p className="mx-auto mt-1.5 max-w-[300px] text-sm text-muted">{teks}</p>
      <p key={goyang} role="img" aria-label={`${kode.length} dari 4 angka terisi`} className={`mt-5 flex justify-center gap-4 ${goyang ? "goyang" : ""}`}>{[0, 1, 2, 3].map((i) => <span key={i} className={`size-4 rounded-full border-2 border-primary ${i < kode.length ? "bg-primary" : ""}`} />)}</p>
      <p role="status" className="mt-3 min-h-6 text-sm font-medium text-danger">{mati ?? pesan}</p>
      <div className="mx-auto mt-2 grid max-w-[270px] grid-cols-3 gap-2.5">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((a) => <button key={a} type="button" disabled={!!mati} onClick={() => tekan(a)} className={tombol}>{a}</button>)}
        <span /><button type="button" disabled={!!mati} onClick={() => tekan("0")} className={tombol}>0</button>
        <button type="button" aria-label="Hapus satu angka" onClick={() => setKode(kode.slice(0, -1))} className="grid h-14 place-items-center text-muted"><Delete aria-hidden /></button>
      </div>
    </div>
  );
}

/** Membuat atau mengganti kode Bunda: diisi dua kali. */
export function DialogBuatKode({ buka, onTutup, onJadi }: { buka: boolean; onTutup: () => void; onJadi?: () => void }) {
  const { ubah } = useKeadaan();
  const [pertama, setPertama] = useState("");
  const tutup = () => { setPertama(""); onTutup(); };
  const isi = (kode: string) => {
    if (!pertama) { setPertama(kode); return; }
    if (kode !== pertama) { setPertama(""); return "Kodenya tidak sama. Ulangi dari awal."; }
    ubah({ kodeBunda: kode });
    tutup();
    onJadi?.();
  };
  return (
    <Dialog buka={buka} onTutup={tutup} judulId="judul-kode" className="!w-[min(380px,92vw)]">
      {buka && <PapanKode judul={pertama ? "Ulangi kodenya" : "Buat kode Bunda"} teks={pertama ? "Masukkan 4 angka yang sama sekali lagi." : "4 angka ini dipakai untuk keluar dari Mode Anak. Jangan beri tahu si kecil."} onIsi={isi} onTutup={tutup} />}
    </Dialog>
  );
}

/** Kunci keluar dari Mode Anak. Setelah lima kali salah, menunggu 30 detik. */
export function DialogKunci({ buka, onTutup, onBenar }: { buka: boolean; onTutup: () => void; onBenar: () => void }) {
  const { kodeBunda } = useKeadaan();
  const [salah, setSalah] = useState(0);
  const [tunggu, setTunggu] = useState(0);
  useEffect(() => {
    if (!tunggu) return;
    const t = setTimeout(() => setTunggu(tunggu - 1), 1000);
    return () => clearTimeout(t);
  }, [tunggu]);
  const isi = (kode: string) => {
    if (kode === kodeBunda) { setSalah(0); onBenar(); return; }
    if (salah + 1 >= BATAS_SALAH) { setSalah(0); setTunggu(JEDA); return "Kode belum cocok."; }
    setSalah(salah + 1);
    return "Kode belum cocok. Coba lagi.";
  };
  return (
    <Dialog buka={buka} onTutup={onTutup} judulId="judul-kode" className="!w-[min(380px,92vw)]">
      {buka && <PapanKode judul="Khusus Bunda" teks="Masukkan kode 4 angka untuk keluar dari Mode Anak." onIsi={isi} onTutup={onTutup} mati={tunggu ? `Terlalu banyak salah. Tunggu ${tunggu} detik.` : undefined} />}
    </Dialog>
  );
}
