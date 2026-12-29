"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Saklar } from "@/components/ui/Saklar";
import { Segera } from "@/components/ui/Segera";
import { DialogBuatKode } from "@/components/belajar/PapanKode";
import { anakKecil } from "@/data/anak";
import { siswa } from "@/data/siswa";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { FotoSiswa } from "./FotoSiswa";
import { Judul } from "./Judul";
import { PilihKelas } from "./PilihKelas";

const kartu = "kartu p-5 shadow-angkat";
const kolom = "mt-1.5 h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-base !outline-none focus:border-primary ";

function BarisSaklar({ judul, teks, nyala, onUbah }: { judul: string; teks: string; nyala: boolean; onUbah: () => void }) {
  return (
    <button type="button" role="switch" aria-checked={nyala} onClick={onUbah} className="flex min-h-14 w-full items-center gap-4 py-2.5 text-left">
      <span className="flex-1"><span className="block font-medium">{judul}</span><span className="block text-kecil text-muted">{teks}</span></span><Saklar nyala={nyala} />
    </button>
  );
}

/** Profil siswa, tampilan, pengingat, dan akun. Semuanya tersimpan di browser ini saja. */
export function Pengaturan() {
  const k = useKeadaan();
  const bunda = anakKecil(k.kelas), kunciNama = bunda ? "namaAnak" : "nama", namaKini = k[kunciNama];
  const [kode, setKode] = useState(false);
  const [isi, setIsi] = useState({ nama: namaKini, email: k.email, sekolah: k.sekolah });
  const [tersimpan, setTersimpan] = useState(false);
  // Simpanan browser baru terbaca setelah halaman tampil.
  useEffect(() => { if (k.siap) setIsi({ nama: namaKini, email: k.email, sekolah: k.sekolah }); }, [k.siap, namaKini, k.email, k.sekolah]);

  const berubah = isi.nama.trim() !== namaKini || isi.email.trim() !== k.email || isi.sekolah.trim() !== k.sekolah;
  const isian = (nama: keyof typeof isi, label: string, lain: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block"><span className="text-kecil font-medium">{label}</span>
      <input className={kolom} value={isi[nama]} onChange={(e) => { setIsi({ ...isi, [nama]: e.target.value }); setTersimpan(false); }} {...lain} /></label>
  );

  return (
    <>
      <Judul judul="Pengaturan" />
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <section className={`${kartu} relative z-10`} {...gerak({ y: 20, tunda: 60, lama: 450 })}>
          <h2 className="text-lg font-semibold">Profil</h2>
          <div className="mt-4 flex items-center gap-4">{bunda ? <img src="/assets/anak-anak.webp" alt="" className="size-16" /> : <FotoSiswa className="size-16" />}<Segera pesan="Ganti foto belum dibuat." className="tombol-sekunder">Ganti Foto</Segera></div>
          <form className="mt-5 space-y-4" onSubmit={(e) => { e.preventDefault(); if (!isi.nama.trim()) return; k.ubah({ [kunciNama]: isi.nama.trim(), email: isi.email.trim(), sekolah: isi.sekolah.trim() }); setTersimpan(true); }}>
            {isian("nama", bunda ? "Nama anak" : "Nama", { required: true, maxLength: 40, autoComplete: bunda ? "off" : "name" })}
            {isian("email", bunda ? "Email Bunda" : "Email", { type: "email", required: true, maxLength: 80, autoComplete: "email" })}
            {isian("sekolah", "Sekolah", { maxLength: 60, placeholder: bunda ? "Nama sekolah anak" : "Nama sekolahmu" })}
            <div className="flex items-center gap-3">
              <button type="submit" disabled={!berubah || !isi.nama.trim()} className="tombol-utama">Simpan</button>
              <span role="status" className="flex items-center gap-1.5 text-kecil font-medium">{tersimpan && !berubah && <><Check aria-hidden size={15} />Tersimpan</>}</span>
            </div>
          </form>
          <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
            <div><p className="font-medium">Jenjang dan kelas</p><p className="text-kecil text-muted">Menentukan lomba yang ditampilkan.</p></div><PilihKelas />
          </div>
        </section>
        <div className="space-y-4">
          {bunda && (
            <section className={kartu} {...gerak({ y: 20, tunda: 90, lama: 450 })}>
              <h2 className="mb-1 text-lg font-semibold">Mode Anak</h2>
              <div className="flex min-h-14 items-center justify-between gap-4 py-2.5"><div><p className="font-medium">Kode Bunda</p><p className="text-kecil text-muted">{k.kodeBunda ? "Dipakai untuk keluar dari Mode Anak." : "Belum dibuat."}</p></div><button type="button" onClick={() => setKode(true)} className="tombol-sekunder shrink-0">{k.kodeBunda ? "Ganti Kode" : "Buat Kode"}</button></div>
              <DialogBuatKode buka={kode} onTutup={() => setKode(false)} />
            </section>
          )}
          <section className={kartu} {...gerak({ y: 20, tunda: 120, lama: 450 })}>
            <h2 className="mb-1 text-lg font-semibold">Tampilan dan pengingat</h2>
            <div className="divide-y divide-line">
              <BarisSaklar judul="Mode gelap" teks="Lebih nyaman untuk belajar malam hari." nyala={k.gelap} onUbah={() => k.ubah({ gelap: !k.gelap })} />
              <BarisSaklar judul="Pengingat belajar" teks="Sekali sehari kalau kamu belum belajar." nyala={k.ingatBelajar} onUbah={() => k.ubah({ ingatBelajar: !k.ingatBelajar })} />
              <BarisSaklar judul="Pengingat jadwal lomba" teks="Sebelum pendaftaran ditutup dan sebelum lomba." nyala={k.ingatLomba} onUbah={() => k.ubah({ ingatLomba: !k.ingatLomba })} />
            </div>
          </section>
          <section className={kartu} {...gerak({ y: 20, tunda: 180, lama: 450 })}>
            <h2 className="mb-1 text-lg font-semibold">Akun</h2>
            <div className="divide-y divide-line">
              <div className="flex min-h-14 items-center justify-between gap-4 py-2.5"><div><p className="font-medium">{siswa.paket}</p><p className="text-kecil text-muted">Premium membuka semua modul dan tryout.</p></div><Link href="/paket" className="tombol-sekunder shrink-0">Buka Premium</Link></div>
              <div className="flex min-h-14 items-center justify-between gap-4 py-2.5"><p className="font-medium">Kata sandi</p><Segera pesan="Ganti kata sandi belum dibuat." className="tombol-sekunder shrink-0">Ganti</Segera></div>
              <div className="flex min-h-14 items-center justify-between gap-4 py-2.5"><p className="font-medium">Keluar dari akun</p><Link href="/" className="flex min-h-11 items-center px-2 text-kecil font-semibold text-danger hover:underline">Keluar</Link></div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
