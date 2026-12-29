"use client";

import { ChevronDown, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { kelasPer, teksSaring } from "@/data/daftar-lomba";
import { useKeadaan } from "@/lib/keadaan";

const jenjang = Object.keys(kelasPer);

/** Pilihan jenjang dan kelas. Dengan `lengkap`, tombolnya ikut menampilkan kelas. Dengan `otomatis`, terbuka sendiri sekali saja, saat situs pertama kali dibuka. */
export function DialogJenjang({ lengkap = false, otomatis = false }: { lengkap?: boolean; otomatis?: boolean }) {
  const { saring, saringTampil, siap, ubah } = useKeadaan();
  const [buka, setBuka] = useState(false);
  const [pilihan, setPilihan] = useState(saring.jenjang);
  const [kelas, setKelas] = useState(saring.kelas);
  const gaya = (aktif: boolean) =>
    `min-h-[52px] border-2 ${aktif ? "border-primary bg-navy-soft font-bold" : "border-line bg-surface"}`;

  const mulai = () => { setPilihan(saring.jenjang); setKelas(saring.kelas); setBuka(true); };
  // Menunggu pilihan tersimpan terbaca dulu, supaya yang tersorot benar.
  useEffect(() => { if (otomatis && siap && !saringTampil) { mulai(); ubah({ saringTampil: true }); } }, [otomatis, siap, saringTampil]);

  return (
    <>
      <button type="button" onClick={mulai} aria-haspopup="dialog"
        className={`tombol-sekunder gap-3 !px-4 !text-ink ${lengkap ? "!min-h-11 !text-base sm:!min-h-10" : "!text-xl"}`}>
        {lengkap ? teksSaring(saring) : saring.jenjang}<ChevronDown aria-hidden size={lengkap ? 16 : 18} />
      </button>
      <Dialog buka={buka} onTutup={() => setBuka(false)} judulId="judul-jenjang">
        <div className="space-y-5 p-7">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="judul-jenjang" className="text-xl font-semibold">Saring daftar lomba</h2>
              <p className="mt-2 text-sm text-muted">Pilihan ini disimpan dan dipakai juga di halaman lain.</p>
            </div>
            <button type="button" aria-label="Tutup" onClick={() => setBuka(false)} className="grid size-12 shrink-0 place-items-center rounded-full"><X /></button>
          </div>
          <fieldset>
            <legend className="mb-2 font-semibold">Jenjang</legend>
            <div className="grid grid-cols-4 gap-2">
              {jenjang.map((j) => (
                <button key={j} type="button" aria-pressed={j === pilihan} className={`rounded-full ${gaya(j === pilihan)}`}
                  onClick={() => { setPilihan(j); setKelas("Semua kelas"); }}>{j}</button>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 font-semibold">Pilih kelas</legend>
            <div className="grid grid-cols-3 gap-2">
              {["Semua kelas", ...kelasPer[pilihan]].map((k) => (
                <button key={k} type="button" aria-pressed={k === kelas} className={`rounded-xl ${gaya(k === kelas)}`}
                  onClick={() => setKelas(k)}>{k}</button>
              ))}
            </div>
          </fieldset>
          <button type="button" className="tombol-utama w-full"
            onClick={() => { ubah({ saring: { jenjang: pilihan, kelas } }); setBuka(false); }}>Terapkan</button>
        </div>
      </Dialog>
    </>
  );
}
