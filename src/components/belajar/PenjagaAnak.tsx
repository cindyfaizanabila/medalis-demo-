"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { useKeadaan } from "@/lib/keadaan";

/** Selama Mode Anak menyala, halaman lain selalu kembali ke peta (tautan atau alamat yang diketik),
    dan tombol kembali tidak membawa anak ke situs sebelumnya. */
export function PenjagaAnak() {
  const { siap, modeAnak } = useKeadaan();
  const lokasi = usePathname();
  const router = useRouter();
  useEffect(() => { if (siap && modeAnak && lokasi !== "/belajar") router.replace("/belajar"); }, [siap, modeAnak, lokasi, router]);
  useEffect(() => {
    if (!siap || !modeAnak || lokasi !== "/belajar") return;
    // Satu langkah cadangan di riwayat, diisi lagi setiap kali tombol kembali ditekan.
    const isi = () => history.pushState(null, "", location.href);
    isi();
    window.addEventListener("popstate", isi);
    return () => window.removeEventListener("popstate", isi);
  }, [siap, modeAnak, lokasi]);
  return null;
}
