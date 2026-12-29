import { Building2, Flag, Map, School, type LucideIcon } from "lucide-react";

/** Ikon dan warna tiap tahap lomba, dipakai di Tryout dan Past Papers. */
export const gayaTahap: Record<string, { ikon: LucideIcon; warna: string }> = {
  Sekolah: { ikon: School, warna: "#7cc243" },
  "Kabupaten/Kota": { ikon: Building2, warna: "#22a3b9" },
  Provinsi: { ikon: Map, warna: "#8b6cf0" },
  Nasional: { ikon: Flag, warna: "#f07d68" },
};
