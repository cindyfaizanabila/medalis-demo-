"use client";

import Link from "next/link";
import { hMin, selisihHari, tanggalPanjang } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";
import { AjakanTryout } from "./AjakanTryout";
import { TanpaTarget } from "./BelumAda";
import { BarisTopik } from "./BarisTopik";
import { Judul } from "./Judul";

export function RingkasanLomba() {
  const k = useKeadaan();
  const t = targetAktif(k);
  if (!t) return <TanpaTarget />;
  const { lomba: l } = t;
  const gantiBidang = (bidang: string) => k.ubah({ target: k.target.map((x) => (x.slug === l.slug ? { ...x, bidang } : x)) });

  return (
    <div key={l.slug + t.bidang} className="space-y-5">
      <Judul judul={`Ringkasan ${t.nama}`}>
        {l.bidang.length > 1 && (
          <label className="text-kecil font-semibold text-primary">
            <span className="mb-1 block text-kecil font-normal text-muted">Ganti bidang</span>
            <select value={t.bidang} onChange={(e) => gantiBidang(e.target.value)} className="min-h-11 rounded-full sm:min-h-9 border-[1.5px] border-primary bg-surface px-4 font-bold">
              {l.bidang.map((b) => <option key={b} value={b}>{l.kode} {b}</option>)}
            </select>
          </label>
        )}
      </Judul>

      {t.materiAda && <AjakanTryout />}

      <div className="grid gap-4 lg:grid-cols-[1fr_310px]">
        <section className="kartu p-5 shadow-angkat" {...gerak({ y: 24, tunda: 60, lama: 500 })}>
          <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Kesiapan</h2><strong className="text-[34px] leading-none text-gold-text">{t.kesiapan}%</strong></div>
          {t.topik.length ? <ul className="mt-2">{t.topik.map((x) => <BarisTopik key={x.nama} {...x} />)}</ul> : <p className="mt-4 text-muted">Daftar topik untuk {t.nama} belum diisi.</p>}
          <p className="mt-3 text-kecil text-muted">Dihitung dari latihan per topik dan skor tryout terakhir.</p>
        </section>
        <section className="di-gelap flex min-h-[180px] flex-col items-start rounded-3xl bg-gradient-to-br from-dark via-primary to-biru p-6 text-on-dark" {...gerak({ y: 24, tunda: 130, lama: 500 })}>
          <p className="mb-5 flex w-full items-center gap-3.5 rounded-2xl border border-white/20 bg-white/10 px-4 py-3"><strong className="whitespace-nowrap text-[36px] leading-none text-gold">{hMin(t.hari)}</strong><span className="leading-snug"><strong className="block first-letter:uppercase">{t.sebutan}</strong>{t.tahap.tanggal}</span></p>
          <p className="text-kecil text-on-dark-muted">Langkah berikutnya</p>
          <h2 className="mt-1.5 text-xl font-bold leading-tight">{t.langkah.judul}</h2>
          <p className="mb-5 mt-2 text-on-dark-muted">{t.langkah.info}</p>
          <Link href={t.langkah.href} className="tombol-utama mt-auto w-full">{t.langkah.tombol}</Link>
        </section>
      </div>

      <section {...gerak({ y: 24, tunda: 200, lama: 500 })}>
        <div className="flex items-center justify-between"><h2 className="text-lg font-semibold">Tahapan {l.judul}</h2><Link href="/info-jadwal" className="flex min-h-11 items-center font-semibold text-primary hover:underline">Info dan jadwal</Link></div>
        <ol className="kartu mt-3 grid gap-5 p-5 shadow-angkat md:auto-cols-fr md:grid-flow-col md:gap-0">
          {l.tahapan.map((x, i) => {
            const berikut = x === t.tahap && selisihHari(x.mulai) >= 0;
            return (
              <li key={x.nama} className="relative flex gap-3 md:block">
                {i < l.tahapan.length - 1 && <span aria-hidden className="absolute left-2 top-4 h-[calc(100%+20px)] w-0.5 bg-line md:left-4 md:top-[7px] md:h-0.5 md:w-full" />}
                <span aria-hidden className={`relative mt-1 block size-4 shrink-0 rounded-full md:mt-0 ${berikut ? "bg-gold" : "bg-line"}`} />
                <div className="md:mt-3 md:pr-3"><h3 className="flex flex-wrap items-center gap-2 font-semibold">{x.nama}{berikut && <span className="rounded-full bg-navy-soft px-2.5 py-0.5 text-kecil text-primary">Berikutnya</span>}</h3><p className="mt-1 text-kecil text-muted">{tanggalPanjang(x.tanggal)}</p></div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
