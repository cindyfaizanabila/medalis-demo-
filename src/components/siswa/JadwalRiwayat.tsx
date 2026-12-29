"use client";

import Link from "next/link";
import { Titik } from "@/components/ui/Titik";
import { cariLomba, hMin, selisihHari } from "@/data/daftar-lomba";
import { riwayat } from "@/data/siswa";
import { nilai } from "@/data/ujian";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";

const kartu = "kartu p-5 shadow-angkat";

export function JadwalRiwayat() {
  const k = useKeadaan();
  if (!k.target.length) return null;
  const jadwal = k.target.flatMap(({ slug }) => {
    const l = cariLomba(slug)!;
    const tahap = l.tahapan.find((t) => selisihHari(t.mulai) >= 0);
    return [
      ...(l.tenggat ? [{ tgl: l.tenggat.mulai, teks: l.tenggat.tanggal, acara: `Pendaftaran ${l.kode} ditutup`, titik: l.warna }] : []),
      ...(tahap ? [{ tgl: tahap.mulai, teks: tahap.tanggal, acara: `${l.kode} ${tahap.nama === "Sekolah" ? "tahap Sekolah" : tahap.nama}`, titik: l.warna }] : []),
    ];
  }).filter((j) => selisihHari(j.tgl) >= 0).sort((a, b) => a.tgl.localeCompare(b.tgl)).slice(0, 5);

  const baru: { kegiatan: string; hasil: string; href?: string }[] = [
    ...(k.hasil ? [{ kegiatan: "Tryout OSN Matematika Paket 2", hasil: `Skor ${nilai(k.hasil.jawaban).skor}, hari ini`, href: "/hasil/2" }] : []),
    ...(k.latihan ? [{ kegiatan: "Latihan Kombinatorika", hasil: `${k.latihan.benar} dari ${k.latihan.total} benar, hari ini` }] : []),
    ...riwayat.map((r) => (r.kegiatan.endsWith("Paket 1") ? { ...r, href: "/hasil/1" } : r)),
  ].slice(0, 4);

  return (
    <div className="grid gap-4 xl:grid-cols-2" data-adegan>
      <section className={kartu} {...gerak({ y: 24, lama: 450 })}>
        <h2 className="flex min-h-10 items-center text-lg font-semibold">Jadwal terdekat</h2>
        <ul>
          {jadwal.map((j, i) => (
            <li key={j.acara} className="relative flex min-h-[46px] items-center gap-3">
              {i < jadwal.length - 1 && <span aria-hidden className="absolute left-[6.5px] top-1/2 h-full w-[3px] bg-line" />}
              <Titik warna={`var(--${j.titik.replace("bg-", "")})`} className="relative" />
              <span className="w-14 shrink-0 text-kecil font-semibold">{j.teks.replace(" 2027", "")}</span>
              <span className="flex-1">{j.acara}</span>
              <span className="font-bold text-gold-text">{hMin(selisihHari(j.tgl))}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className={kartu} {...gerak({ y: 24, tunda: 70, lama: 450 })}>
        <div className="flex min-h-10 items-center justify-between">
          <h2 className="text-lg font-semibold">Riwayat terakhir</h2>
          <Link href="/ringkasan-hasil" className="flex min-h-11 items-center font-semibold text-primary hover:underline">Lihat semua</Link>
        </div>
        <ul className="divide-y divide-line">
          {baru.map((r) => (
            <li key={r.kegiatan} className="flex min-h-[46px] flex-wrap items-center justify-between gap-x-3 py-2">
              {r.href ? <Link href={r.href} className="font-medium hover:underline">{r.kegiatan}</Link> : <span className="font-medium">{r.kegiatan}</span>}
              <span className="text-kecil text-muted">{r.hasil}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
