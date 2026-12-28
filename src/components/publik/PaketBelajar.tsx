"use client";

import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { Segera } from "@/components/ui/Segera";
import { gerak } from "@/lib/gerak";

const harga = { "1 bulan": "Rp199.000", "3 bulan": "Rp499.000", "1 tahun": "Rp1.490.000" };
type Lama = keyof typeof harga;
const lama = Object.keys(harga) as Lama[];

const Isi = ({ daftar, emas = false }: { daftar: string[]; emas?: boolean }) => (
  <ul className="mt-4 flex-1 space-y-2.5 text-sm">
    {daftar.map((d) => (
      <li key={d} className="flex gap-2.5">
        <span aria-hidden className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${emas ? "bg-gold-soft" : "bg-navy-soft"}`}><Check size={13} strokeWidth={2.5} /></span>{d}
      </li>
    ))}
  </ul>
);
const tombol = "tombol w-full border-navy-soft bg-navy-soft text-primary hover:brightness-95";

export function PaketBelajar() {
  const [pilih, setPilih] = useState<Lama>("3 bulan");
  const lain = lama.filter((l) => l !== pilih).map((l) => `${l} ${harga[l]}`).join(", ");

  return (
    <section className="relative -mt-[104px] overflow-hidden px-4 pb-14 pt-[116px]">
      {/* Lengkung latar selebar layar, sampai kartu harga. */}
      <img src="/assets/hero-lengkung.svg" alt="" className="absolute inset-x-0 top-0 h-[660px] w-full" />
      <div className="relative mx-auto max-w-[996px] text-center">
        <div {...gerak({ y: 40 })}>
          <h1 className="text-[26px] font-bold">Paket Belajar</h1>
          <p className="mx-auto mt-2 max-w-[480px] text-sm text-muted">Mulai gratis untuk mencoba alurnya. Lanjut ke Premium kalau kamu butuh persiapan lengkap sampai hari lomba.</p>
        </div>
        {/* Penanda bergeser ke lama langganan yang dipilih. */}
        <div role="group" aria-label="Lama langganan" className="relative mx-auto mt-6 grid w-[282px] grid-cols-3 rounded-full bg-surface p-1" {...gerak({ y: 26, tunda: 120 })}>
          <span aria-hidden className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-full bg-primary transition-transform duration-300 ease-out" style={{ transform: `translateX(${lama.indexOf(pilih) * 100}%)` }} />
          {lama.map((l) => (
            <button key={l} type="button" aria-pressed={l === pilih} onClick={() => setPilih(l)}
              className={`relative min-h-10 rounded-full text-kecil transition-colors duration-200 ${l === pilih ? "font-bold text-on-dark" : "text-muted"}`}>{l}</button>
          ))}
        </div>

        <div className="mt-8 grid text-left lg:mt-[68px] lg:grid-cols-[1fr_336px_1fr]">
          <article className="flex flex-col rounded-[20px] bg-surface p-6 shadow-angkat lg:min-h-[430px] lg:rounded-r-none" {...gerak({ x: -70, tunda: 250, lama: 850 })}>
            <p className="text-[30px] font-bold leading-tight">Rp0</p>
            <h2 className="mt-2 text-xl font-bold">Free</h2>
            <p className="mt-2 text-kecil text-muted">Untuk mencoba alur <Medalis /></p>
            <Isi daftar={["[Jumlah] lomba target", "Modul bab pertama tiap topik", "Latihan topik terbatas", "Tryout umum per jenjang", "Tutor Olimpix 10 pertanyaan per hari"]} />
            <Link href="/masuk?baru" className={`${tombol} mt-6`}>Coba Gratis</Link>
          </article>
          <article className="relative z-10 my-5 flex flex-col rounded-[20px] bg-gradient-to-b from-[#F7DC8B] to-gold p-6 shadow-angkat lg:-mb-0 lg:-mt-10 lg:mb-5" {...gerak({ y: 110, s: 0.85, tunda: 380, lama: 1000, pegas: true })}>
            <span className="self-end rounded-full bg-gold-soft px-3 py-1 text-kecil font-semibold text-ink">Paling lengkap</span>
            <p className="mt-3 flex flex-wrap items-baseline gap-2"><strong key={pilih} className="text-[30px] leading-tight" {...gerak({ y: 18, lama: 300 })}>{harga[pilih]}</strong><span className="text-kecil">/{pilih}</span></p>
            <p className="mt-1.5 text-kecil">{lain}</p>
            <h2 className="mt-2 text-xl font-bold">Premium</h2>
            <p className="mt-2 text-kecil">Persiapan lengkap sampai hari lomba</p>
            <Isi emas daftar={["Lomba target tanpa batas", "Semua modul dan latihan topik", "Paket tryout format lomba dan past papers lengkap", "Tutor Olimpix 50 pertanyaan per hari", "Laporan mingguan ke WhatsApp orang tua"]} />
            <Link href="/masuk" className="tombol mt-6 w-full border-surface bg-surface text-ink hover:brightness-95">Masuk untuk berlangganan</Link>
          </article>
          <article className="flex flex-col rounded-[20px] bg-surface p-6 shadow-angkat lg:rounded-l-none" {...gerak({ x: 70, tunda: 250, lama: 850 })}>
            <p className="text-[30px] font-bold leading-tight">Rp699.000</p>
            <h2 className="mt-3 flex flex-wrap items-center gap-2.5 text-xl font-bold">Sekolah<span className="rounded-full border border-dashed border-gold-text px-2.5 py-1 text-kecil font-medium text-gold-text">Segera hadir</span></h2>
            <p className="mt-2 text-kecil text-muted">Untuk guru dan sekolah</p>
            <Isi daftar={["Latihan bersama untuk satu kelas", "Laporan kelas untuk guru"]} />
            <Segera pesan="Nomor WhatsApp belum diisi." className={`${tombol} mt-6`}>Hubungi kami</Segera>
          </article>
        </div>
        <p className="mt-5 text-kecil text-muted">Selama beta, Premium diaktifkan oleh tim <Medalis />.</p>
      </div>
    </section>
  );
}
