"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { TeksMedalis } from "@/components/ui/Medalis";
import { IsiPersiapan } from "@/components/lomba/IsiPersiapan";
import { KartuLomba } from "@/components/lomba/KartuLomba";
import { TahapanLomba } from "@/components/lomba/TahapanLomba";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { Remah } from "@/components/ui/Remah";
import { TombolLebar } from "@/components/ui/TombolLebar";
import { Segera } from "@/components/ui/Segera";
import { daftarLomba, teksKelas, type Lomba } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";

export function DetailLomba({ slug }: { slug: string }) {
  const l = daftarLomba.find((x) => x.slug === slug) as Lomba;
  const [bidang, setBidang] = useState(l.bidang[0]);
  const lain = daftarLomba.filter((x) => x.slug !== slug && !x.selesai).slice(0, 3);
  // Lomba yang dipilih dibawa ke login, lalu ke L-01.
  const mulai = <Link href={`/masuk?lomba=${l.slug}&bidang=${encodeURIComponent(bidang)}`} className="tombol-utama">Mulai Persiapan Gratis</Link>;

  return (
    <div className="mx-auto max-w-[1028px] space-y-11 px-4 pb-20 pt-2">
      <div>
        <Remah jalur={[["Beranda", "/"], ["Daftar Lomba", "/lomba"], [l.edisi]]} />
        <div className="mt-3 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div {...gerak({ x: -60, lama: 800 })}>
            <p className="flex items-center gap-3">
              <LogoLomba lomba={l} className="size-11 rounded-xl" tanpaLogo="bg-navy-soft text-primary" />
              <span className="rounded-full bg-primary px-2.5 py-1 text-kecil font-medium text-on-dark">{l.tingkat}</span>
            </p>
            <h1 className="mt-4 text-[28px] font-bold leading-[1.2] lg:text-[34px]">Persiapan {l.judul}</h1>
            <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-muted"><TeksMedalis teks={l.deskripsi} /></p>
            <div className="mt-5 flex flex-wrap items-center gap-4">{mulai}<span className="text-kecil text-muted">Masuk dengan akun Google.</span></div>
          </div>
          <section className="kartu p-5 shadow-angkat" {...gerak({ x: 80, tunda: 150, lama: 800 })}>
            <h2 className="text-lg font-semibold">Sekilas lomba <span className="tag ml-1">Contoh</span></h2>
            <dl className="mt-3 space-y-2.5">
              {[["Penyelenggara", l.penyelenggara], ["Peserta", `Siswa SMP ${teksKelas(l)}`], ["Cara daftar", l.caraDaftar], ["Status", l.status]].map(([k, v]) => (
                <div key={k}><dt className="text-kecil text-muted">{k}</dt><dd className="text-sm">{v}</dd></div>
              ))}
            </dl>
            <Segera pesan="Alamat situs resmi belum diisi." className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline">Kunjungi situs resmi<ExternalLink aria-hidden size={16} /></Segera>
          </section>
        </div>
      </div>

      {l.bidang.length > 1 && (
        <section>
          <h2 className="mb-3 font-semibold">Pilih bidang</h2>
          <PilPilihan label="Bidang" gaya="garis" pilihan={l.bidang.map((nilai) => ({ nilai }))} dipilih={bidang} onPilih={setBidang} />
          <p className="mt-3 text-kecil text-muted">Materi, format soal, dan tryout di bawah mengikuti bidang yang kamu pilih.</p>
        </section>
      )}
      <TahapanLomba lomba={l} bidang={bidang} />
      <IsiPersiapan lomba={l} bidang={bidang}>
        <div className="[&>a]:w-full">{mulai}</div>
        <p className="mt-3 text-kecil text-muted">Masuk dengan akun Google. Modul dan tryout dibuka setelah masuk.</p>
      </IsiPersiapan>

      {l.tanya && (
        <section data-adegan>
          <h2 className="text-xl font-bold lg:text-2xl" {...gerak({ y: 30 })}>Pertanyaan seputar {l.kode}</h2>
          <div className="mt-4 space-y-2">
            {l.tanya.map((t, i) => (
              <details key={t.tanya} open={i === 0} className="kartu group px-5" {...gerak({ y: 30, tunda: 100 + i * 90 })}>
                <summary className="flex min-h-[52px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  {t.tanya}<ChevronDown aria-hidden size={16} className="shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <p className="max-w-[800px] pb-4 text-sm text-muted"><TeksMedalis teks={t.jawab ?? "Jawaban untuk pertanyaan ini belum ditulis."} /></p>
              </details>
            ))}
          </div>
        </section>
      )}

      <section data-adegan>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold lg:text-2xl">Lomba lain untuk SMP</h2>
          <TombolLebar href="/lomba">Lihat semua</TombolLebar>
        </div>
        <ul className="mt-12 grid gap-x-4 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {lain.map((x, i) => (
            <li key={x.slug} {...gerak({ y: 70, s: 0.8, tunda: 100 + i * 110, lama: 900, pegas: true })}><KartuLomba lomba={x} href={`/lomba/${x.slug}`} tombol="Lihat Persiapan" /></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
