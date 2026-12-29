import { materi } from "@/data/materi";
import type { Keadaan } from "./keadaan";

/** Topik beserta kemajuan siswa: modul yang sudah dibaca sampai akhir menjadi 100%. */
export const materiSiswa = (k: Keadaan) => materi.map((t) => {
  const modul = t.modul.map((m) => (k.modulDibaca.includes(m.slug) ? { ...m, persen: 100 } : m));
  return { ...t, modul, dibaca: modul.filter((m) => m.persen === 100).length };
});
