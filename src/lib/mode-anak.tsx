"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DialogBuatKode } from "@/components/belajar/PapanKode";
import { useKeadaan } from "@/lib/keadaan";

/** Menyalakan Mode Anak langsung di satu lomba. Pertama kali, Bunda membuat kodenya dulu: pasang `dialog` di halamannya. */
export function useModeAnak() {
  const { kodeBunda, ubah } = useKeadaan();
  const router = useRouter();
  const [tunggu, setTunggu] = useState<string | null>(null);
  const masuk = (slug: string) => {
    // Layar penuh menyembunyikan alamat dan tab. Tidak semua browser mendukungnya.
    document.documentElement.requestFullscreen?.().catch(() => {});
    ubah({ modeAnak: true, lombaAnak: slug });
    router.push("/belajar");
  };
  return {
    mulai: (slug: string) => (kodeBunda ? masuk(slug) : setTunggu(slug)),
    dialog: <DialogBuatKode buka={tunggu !== null} onTutup={() => setTunggu(null)} onJadi={() => tunggu && masuk(tunggu)} />,
  };
}
