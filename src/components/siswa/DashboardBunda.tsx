"use client";

import { Check, Gamepad2, LockKeyhole, Play, Plus, Star, X } from "lucide-react";
import { useState } from "react";
import { berkasPeta } from "@/components/belajar/GambarPeta";
import { Dialog } from "@/components/ui/Dialog";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { levelSekarang, lombaAnak, lombaIkut, persenBintang, totalBintang } from "@/data/anak";
import { hMin, selisihHari } from "@/data/daftar-lomba";
import { siswa } from "@/data/siswa";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { useModeAnak } from "@/lib/mode-anak";
import { PilihKelas } from "./PilihKelas";

/** Dashboard orang tua untuk TK sampai SD kelas 3: semua lomba anak. Mengetuk satu lomba langsung menyalakan Mode Anak. */
export function DashboardBunda() {
  const k = useKeadaan();
  const { mulai, dialog } = useModeAnak();
  const [atur, setAtur] = useState(false);
  const ikut = lombaIkut(k.lombaAnakIkut), dekat = ikut[0];
  const bintang = k.bintangAnak[dekat.slug], kini = dekat.level[levelSekarang(dekat, bintang)];
  const alih = (slug: string) => k.ubah({ lombaAnakIkut: k.lombaAnakIkut.includes(slug) ? k.lombaAnakIkut.filter((x) => x !== slug) : [...k.lombaAnakIkut, slug] });

  return (
    <>
      <div className="relative z-20 flex flex-wrap items-center justify-between gap-3" {...gerak({ y: 12, lama: 400 })}>
        <div className="flex min-w-0 items-center gap-3">
          <img src="/assets/anak-anak.webp" alt="" width={64} height={64} />
          <div className="min-w-0">
            <h1 className="text-2xl font-bold leading-tight [overflow-wrap:anywhere]">Halo, Bunda {k.namaAnak}</h1>
            <p className="mt-1 text-muted">{siswa.tanggal} <span className="tag ml-1.5">Contoh</span></p>
          </div>
        </div>
        <div className="flex items-center gap-3 max-sm:w-full max-sm:justify-between"><span className="text-base font-semibold">Kelas {k.namaAnak}:</span><PilihKelas emas /></div>
      </div>

      {/* Lomba yang tanggalnya paling dekat. Petanya memudar ke warna panel. */}
      <section className={`${dekat.peta === "salju" ? "panel-salju" : "panel-pulau"} relative overflow-hidden rounded-3xl md:min-h-[300px]`} {...gerak({ y: 20, tunda: 60, lama: 450 })}>
        <div aria-hidden className="relative h-[170px] [mask-image:linear-gradient(#000_45%,transparent)] md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[62%] md:[mask-image:linear-gradient(90deg,transparent,#000_58%)]">
          <img src={berkasPeta[dekat.peta].lebar} alt="" className="absolute inset-0 size-full object-cover" />
        </div>
        <img src="/assets/burung-api.webp" alt="" className="absolute right-3 top-7 w-[120px] md:bottom-5 md:right-8 md:top-auto md:w-[170px]" />
        <div className="relative p-5 max-md:pt-1 sm:p-7 md:max-w-[58%]">
          <p className="text-base font-semibold">Lomba terdekat</p>
          <h2 className="mt-1 text-[26px] font-bold leading-tight lg:text-[30px]">{dekat.nama}</h2>
          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1"><strong className="text-[44px] leading-none">{hMin(selisihHari(dekat.mulai))}</strong><span className="text-lg">{dekat.tanggal}</span></p>
          <div className="mt-4 flex max-w-[400px] items-center gap-3"><div className="flex-1"><ProgressBar persen={persenBintang(dekat, bintang)} label={`Bintang ${dekat.nama}`} jalur="bg-white" /></div><strong className="flex items-center gap-1 whitespace-nowrap text-base"><Star aria-hidden size={18} className="fill-gold text-gold" />{totalBintang(bintang)} dari {dekat.level.length * 3}</strong></div>
          <button type="button" onClick={() => mulai(dekat.slug)} className="tombol-utama mt-5 !min-h-[52px] !px-7 !text-base max-sm:w-full"><Gamepad2 aria-hidden size={21} />Main {kini.nama}</button>
        </div>
      </section>

      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-[22px] font-bold">Lomba {k.namaAnak}</h2>
          <button type="button" onClick={() => setAtur(true)} className="tombol-sekunder"><Plus aria-hidden size={19} />Tambah Lomba</button>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {ikut.map((x, i) => {
            const b = k.bintangAnak[x.slug];
            return (
              <li key={x.slug} className="grid" {...gerak({ y: 20, tunda: 120 + i * 60, lama: 450 })}>
                <button type="button" onClick={() => mulai(x.slug)} className="kartu naik group flex flex-col overflow-hidden text-left shadow-angkat">
                  <span className={`relative flex h-[136px] w-full items-center justify-between overflow-hidden px-5 pb-4 ${x.warna}`}>
                    <span aria-hidden className="absolute -right-6 -top-14 size-44 rounded-full [background:rgba(255,255,255,.28)]" />
                    <strong className="relative text-[40px] leading-none">{hMin(selisihHari(x.mulai))}</strong>
                    <img src={`/assets/anak-${x.ikon}.webp`} alt="" className="relative size-[108px] object-contain transition-transform duration-300 group-hover:scale-110" />
                    <img src="/assets/lengkung-kartu.svg" alt="" className="absolute inset-x-0 -bottom-px h-5 w-full" />
                  </span>
                  <span className="flex w-full flex-1 flex-col p-5 pt-3">
                    <strong className="text-xl font-bold leading-snug">{x.nama}</strong>
                    <span className="mt-1.5 text-muted">{x.tanggal}</span>
                    <span className="mb-1.5 mt-4 flex items-center justify-between font-medium"><span className="flex items-center gap-1"><Star aria-hidden size={17} className="fill-gold text-gold" />{totalBintang(b)} dari {x.level.length * 3}</span><span>{persenBintang(x, b)}%</span></span>
                    <ProgressBar persen={persenBintang(x, b)} label={`Bintang ${x.nama}`} />
                    <span className={`tombol tombol-warna mt-5 w-full ${x.warna}`}><Play aria-hidden size={18} className="fill-current" />Main Sekarang</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 flex gap-2 text-muted"><LockKeyhole aria-hidden size={18} className="mt-0.5 shrink-0" />Layar terkunci selama anak bermain. Untuk keluar, Bunda memasukkan kode 4 angka.</p>
      </section>

      {dialog}
      <Dialog buka={atur} onTutup={() => setAtur(false)} judulId="judul-atur" className="!w-[min(560px,94vw)]">
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 id="judul-atur" className="text-[22px] font-bold leading-tight">Tambah lomba untuk {k.namaAnak}</h2>
            <button type="button" aria-label="Tutup" onClick={() => setAtur(false)} className="-mr-3 -mt-2.5 grid size-12 shrink-0 place-items-center"><X aria-hidden size={22} /></button>
          </div>
          <ul className="mt-3 space-y-2.5">
            {lombaAnak.map((x) => {
              const ada = k.lombaAnakIkut.includes(x.slug), satu = ada && ikut.length === 1;
              return (
                <li key={x.slug} className={`flex items-center gap-3 rounded-2xl border-[1.5px] p-2.5 pr-3 ${ada ? "border-gold" : "border-line"}`}>
                  <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-xl p-1.5 ${x.warna}`}><img src={`/assets/anak-${x.ikon}.webp`} alt="" /></span>
                  <span className="min-w-0 flex-1 leading-snug"><strong className="block text-base font-semibold">{x.nama}</strong><span className="text-muted">{x.tanggal}</span></span>
                  <button type="button" disabled={satu} aria-label={`${ada ? "Hapus" : "Tambah"} ${x.nama}`} title={satu ? "Minimal satu lomba" : undefined} onClick={() => alih(x.slug)} className={`${ada ? "tombol-sekunder" : "tombol-utama"} shrink-0 !px-4`}>{ada ? "Hapus" : "Tambah"}</button>
                </li>
              );
            })}
          </ul>
          <button type="button" onClick={() => setAtur(false)} className="tombol-utama mt-5 w-full !min-h-12"><Check aria-hidden size={19} />Selesai</button>
        </div>
      </Dialog>
    </>
  );
}
