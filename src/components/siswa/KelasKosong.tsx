import type { Saring } from "@/data/daftar-lomba";
import { teksSiswa } from "@/data/daftar-lomba";
import { BelumAda } from "./BelumAda";

/** Contoh lomba baru diisi untuk SMP. Kelas kecil diarahkan ke permainan. */
export function KelasKosong({ kelas, polos }: { kelas: Saring; polos?: boolean }) {
  const kecil = kelas.jenjang === "TK" || (kelas.jenjang === "SD" && Number(kelas.kelas.replace(/\D/g, "")) <= 3);
  if (polos && !kecil) return <p className="kartu p-5 text-muted">Lomba untuk {teksSiswa(kelas)} belum diisi. Contohnya baru dibuat untuk SMP.</p>;
  return kecil
    ? <BelumAda judul="Mulai dari permainan" teks="Untuk TK sampai SD kelas 3, belajar dimulai dari permainan di Peta Belajar." href="/belajar" tombol="Buka Peta Belajar" />
    : <BelumAda judul={`Lomba ${teksSiswa(kelas)} belum diisi`} teks="Contoh lomba baru dibuat untuk SMP. Ganti kelasnya di Jelajah Lomba untuk melihat isinya." href="/jelajah" tombol="Ke Jelajah Lomba" />;
}
