"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { Check } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TeksMedalis } from "@/components/ui/Medalis";
import { IsiPersiapan } from "@/components/lomba/IsiPersiapan";
import { TahapanLomba } from "@/components/lomba/TahapanLomba";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { Remah } from "@/components/ui/Remah";
import { Segera } from "@/components/ui/Segera";
import { cariLomba, hMin, namaTarget, selisihHari, teksKelas } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { BATAS_TARGET } from "./LombaTarget";

export function DetailTarget({ slug }: { slug: string }) {
  const l = cariLomba(slug)!;
  const k = useKeadaan();
  const router = useRouter();
  const ada = k.target.find((t) => t.slug === slug);
  const [pilih, setPilih] = useState<string | null>(null);
  const bidang = pilih ?? ada?.bidang ?? l.bidang[0];
  const nama = namaTarget(l, bidang);
  const penuh = !ada && k.target.length >= BATAS_TARGET;
  const simpan = () => k.ubah({ target: ada ? k.target.map((t) => (t.slug === slug ? { slug, bidang } : t)) : [...k.target, { slug, bidang }], aktif: k.aktif || slug });

  return (
    <>
      <Remah jalur={[["Jelajah Lomba", "/jelajah"], [l.kode]]} />
      <div className="!mt-4 grid items-start gap-6 xl:grid-cols-[1fr_300px]">
        <div className="space-y-8">
          <header className={`relative overflow-hidden rounded-3xl p-6 ${l.warna}`} {...gerak({ y: 24, lama: 500 })}>
            <span aria-hidden className="absolute -right-8 -top-16 size-56 rounded-full [background:rgba(255,255,255,.25)]" />
            <LogoLomba lomba={l} className="relative size-11 rounded-xl" tanpaLogo="bg-surface" />
            <h1 className="relative mt-4 text-2xl font-bold leading-tight lg:text-[28px]">{l.nama}</h1>
            <p className="relative mt-2">{l.penyelenggara}, untuk {teksKelas(l, " sampai ")}</p>
          </header>
          {l.bidang.length > 1 && (
            <section>
              <h2 className="mb-3 font-semibold">Pilih bidang fokusmu</h2>
              <PilPilihan label="Bidang" gaya="garis" pilihan={l.bidang.map((nilai) => ({ nilai }))} dipilih={bidang} onPilih={setPilih} />
              <p className="mt-3 text-kecil text-muted">Format soal, topik, latihan, dan tryout mengikuti bidang yang dipilih.</p>
            </section>
          )}
          <TahapanLomba lomba={l} bidang={bidang} />
          <IsiPersiapan lomba={l} bidang={bidang} />
        </div>
        <aside className="kartu flex flex-col gap-3 p-5 shadow-angkat xl:sticky xl:top-10" {...gerak({ x: 40, tunda: 120, lama: 500 })}>
          {l.tenggat ? (
            <div>
              <p className="text-kecil text-muted">Pendaftaran ditutup</p>
              <p className="my-1 text-[34px] font-bold leading-tight text-gold-text">{hMin(selisihHari(l.tenggat.mulai))}</p>
              <p className="text-kecil text-muted">{l.tenggat.tanggal}, {l.tenggat.cara}</p>
            </div>
          ) : <p className="font-semibold">{l.status}</p>}
          {l.selesai ? <p className="text-kecil text-muted">Edisi ini sudah selesai, jadi belum bisa dijadikan target.</p>
            : ada ? (
              <>
                <p key={ada.bidang} role="status" className="flex items-center gap-2 rounded-xl bg-navy-soft p-3 text-kecil" {...gerak({ s: 0.94, lama: 250 })}><Check aria-hidden size={18} className="shrink-0 text-primary" />{namaTarget(l, ada.bidang)} ada di target lombamu</p>
                {ada.bidang !== bidang
                  ? <button type="button" className="tombol-utama" onClick={simpan}>Ganti fokus ke {nama}</button>
                  : <button type="button" className="tombol-utama" onClick={() => { k.ubah({ aktif: slug }); router.push("/ringkasan"); }}>Buka Persiapan</button>}
                <Link href="/lomba-saya" className="flex min-h-11 items-center text-kecil font-semibold text-primary hover:underline">Lihat di Lomba Saya</Link>
              </>
            ) : (
              <>
                <button type="button" className="tombol-utama" disabled={penuh} onClick={simpan}>Tambahkan ke Target</button>
                {penuh && <p className="text-kecil text-muted">Targetmu sudah {BATAS_TARGET} lomba. <Link href="/lomba-saya" className="font-semibold text-primary underline">Hapus salah satu dulu</Link>.</p>}
              </>
            )}
          <Segera pesan="Alamat situs resmi belum diisi." className="min-h-11 text-left text-kecil font-semibold text-primary hover:underline">Kunjungi situs resmi</Segera>
          <p className="text-kecil text-muted"><TeksMedalis teks={l.catatan} /></p>
        </aside>
      </div>
    </>
  );
}
