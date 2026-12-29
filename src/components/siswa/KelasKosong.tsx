import { anakKecil } from "@/data/anak";
import type { Saring } from "@/data/daftar-lomba";
import { teksSiswa } from "@/data/daftar-lomba";
import { BelumAda } from "./BelumAda";

/** Contoh lomba baru diisi untuk SMP. Kelas kecil diarahkan ke permainan. */
export function KelasKosong({ kelas, polos }: { kelas: Saring; polos?: boolean }) {
  const kecil = anakKecil(kelas);
  if (polos && !kecil) return <p className="kartu p-5 text-muted">Lomba untuk {teksSiswa(kelas)} belum diisi. Contohnya baru dibuat untuk SMP.</p>;
  return kecil
    ? <BelumAda judul="Belajar lewat permainan" teks="Untuk TK sampai SD kelas 3, Bunda memilih lomba di dashboard, lalu anak langsung bermain di Mode Anak." href="/dashboard" tombol="Buka Dashboard Bunda" />
    : <BelumAda judul={`Lomba ${teksSiswa(kelas)} belum diisi`} teks="Contoh lomba baru dibuat untuk SMP. Ganti kelasnya di Jelajah Lomba untuk melihat isinya." href="/jelajah" tombol="Ke Jelajah Lomba" />;
}
