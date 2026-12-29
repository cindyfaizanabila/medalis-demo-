"use client";

import { Check, Lightbulb, Star } from "lucide-react";
import { useState } from "react";
import { KalenderLomba } from "@/components/lomba/KalenderLomba";
import { PilPilihan } from "@/components/ui/PilPilihan";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { anakKecil, levelSekarang, lombaIkut, namaJenis, persenBintang, totalBintang, type LombaAnak } from "@/data/anak";
import { hMin, selisihHari } from "@/data/daftar-lomba";
import { hariBelajar, mingguIni } from "@/data/siswa";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { BelumAda } from "./BelumAda";
import { Judul } from "./Judul";

const kartu = "kartu p-5 shadow-angkat sm:p-6";
const KhususBunda = ({ judul }: { judul: string }) => <><Judul judul={judul} /><BelumAda judul="Halaman untuk orang tua" teks="Halaman ini tampil untuk akun TK sampai SD kelas 3. Ganti kelasnya di Pengaturan." href="/dashboard" tombol="Ke Dashboard" /></>;

/** Pilihan lomba di atas halaman. Awalnya lomba yang paling dekat. */
function useLombaPilihan() {
  const k = useKeadaan();
  const ikut = lombaIkut(k.lombaAnakIkut);
  const [pilih, setPilih] = useState("");
  const l: LombaAnak = ikut.find((x) => x.slug === pilih) ?? ikut[0];
  const pil = ikut.length > 1 && <PilPilihan label="Lomba" pilihan={ikut.map((x) => ({ nilai: x.slug, teks: x.nama.replace("Lomba ", "") }))} dipilih={l.slug} onPilih={setPilih} />;
  return { k, ikut, l, pil };
}

/** Analitik untuk orang tua: ringkasan semua lomba, kemampuan, dan bintang tiap level. */
export function Perkembangan() {
  const { k, ikut, l, pil } = useLombaPilihan();
  if (k.siap && !anakKecil(k.kelas)) return <KhususBunda judul="Perkembangan" />;
  const bintang = k.bintangAnak[l.slug] ?? [], sekarang = levelSekarang(l, bintang);
  const semua = ikut.flatMap((x) => x.level.map((v, i) => ({ ...v, n: k.bintangAnak[x.slug]?.[i] ?? 0 })));
  const selesai = semua.filter((v) => v.n);
  // Rata-rata bintang per kemampuan, hanya dari level yang sudah dimainkan.
  const mampu = (Object.keys(namaJenis) as (keyof typeof namaJenis)[]).flatMap((j) => {
    const x = selesai.filter((v) => v.jenis === j);
    return x.length ? [{ nama: namaJenis[j], persen: Math.round((x.reduce((a, v) => a + v.n, 0) / (x.length * 3)) * 100) }] : [];
  }).sort((a, b) => b.persen - a.persen);
  const angka = [[totalBintang(semua.map((v) => v.n)), "bintang terkumpul"], [`${selesai.length} dari ${semua.length}`, "level selesai"], [`${hariBelajar} dari 7`, "hari bermain minggu ini"]];

  return (
    <>
      <Judul judul={`Perkembangan ${k.namaAnak}`}><span className="tag">Contoh</span></Judul>
      <dl className="grid gap-4 sm:grid-cols-3">
        {angka.map(([a, b], i) => <div key={b} className="kartu flex flex-col-reverse p-5 shadow-angkat" {...gerak({ y: 20, tunda: 60 + i * 60, lama: 450 })}><dt className="mt-1.5 text-muted">{b}</dt><dd className="text-[34px] font-bold leading-none">{a}</dd></div>)}
      </dl>
      <div className="grid items-start gap-4 xl:grid-cols-2">
        <section className={kartu} {...gerak({ y: 24, tunda: 220, lama: 450 })}>
          <h2 className="text-lg font-semibold">Kemampuan</h2>
          {mampu.length ? <ul className="mt-3 space-y-4">{mampu.map((m) => <li key={m.nama}><p className="mb-1.5 flex justify-between gap-3 text-base"><span className="font-medium">{m.nama}</span><strong>{m.persen}%</strong></p><ProgressBar persen={m.persen} label={m.nama} /></li>)}</ul>
            : <p className="mt-3 text-muted">Muncul setelah {k.namaAnak} menyelesaikan satu level.</p>}
        </section>
        <section className={kartu} {...gerak({ y: 24, tunda: 270, lama: 450 })}>
          <h2 className="text-lg font-semibold">Hari bermain minggu ini</h2>
          <ul className="mt-5 flex justify-between gap-1">{mingguIni.map(([h, ya]) => <li key={h} className="text-center text-muted"><span className={`mx-auto mb-2 grid size-9 place-items-center rounded-full sm:size-11 ${ya ? "bg-gold text-[#0f1b33]" : "border border-line"}`}>{ya && <Check aria-label="Bermain" size={20} strokeWidth={3} />}</span>{h}</li>)}</ul>
        </section>
      </div>
      <section className={kartu} {...gerak({ y: 24, tunda: 320, lama: 450 })}>
        <h2 className="text-lg font-semibold">Bintang tiap level</h2>
        {pil && <div className="mt-4">{pil}</div>}
        <div className="mt-5 flex items-center gap-3"><div className="flex-1"><ProgressBar persen={persenBintang(l, bintang)} label={`Bintang ${l.nama}`} /></div><strong className="text-base">{persenBintang(l, bintang)}%</strong></div>
        <ul className="mt-3 grid gap-x-10 md:grid-cols-2">
          {l.level.map((v, i) => {
            const n = bintang[i] ?? 0;
            return (
              <li key={v.nama} className="flex min-h-[68px] items-center gap-3 border-b border-line py-2">
                <img src={`/assets/anak-${v.ikon}.webp`} alt="" width={46} height={46} className={i > sekarang ? "opacity-40 grayscale" : ""} />
                <span className="flex-1 text-base font-medium">{v.nama}</span>
                {n ? <span role="img" aria-label={`${n} dari 3 bintang`} className="flex gap-0.5">{[1, 2, 3].map((s) => <Star key={s} aria-hidden size={21} className={s <= n ? "fill-gold text-gold" : "text-line"} />)}</span>
                  : <span className="text-muted">{i === sekarang ? "Berikutnya" : "Belum terbuka"}</span>}
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}

/** Semua lomba yang diikuti anak, dari yang paling dekat, dan kalendernya. */
export function JadwalLomba() {
  const { k, ikut } = useLombaPilihan();
  if (k.siap && !anakKecil(k.kelas)) return <KhususBunda judul="Jadwal Lomba" />;
  return (
    <>
      <Judul judul="Jadwal Lomba"><span className="tag">Contoh</span></Judul>
      <ol className="space-y-3">
        {ikut.map((x, i) => (
          <li key={x.slug} className={`kartu flex flex-wrap items-center gap-x-3.5 overflow-hidden sm:gap-x-5 p-4 shadow-angkat sm:pr-7 ${i ? "" : "!border-gold"}`} {...gerak({ y: 20, tunda: 60 + i * 70, lama: 450 })}>
            <span aria-hidden className={`grid size-14 shrink-0 place-items-center rounded-2xl p-1.5 sm:size-[72px] sm:p-2 ${x.warna}`}><img src={`/assets/anak-${x.ikon}.webp`} alt="" /></span>
            <span className="min-w-0 flex-1 leading-snug"><strong className="block text-base font-semibold sm:text-lg">{x.nama}</strong><span className="text-base text-muted">{x.tanggal}</span></span>
            <strong className="whitespace-nowrap text-2xl leading-none text-gold-text sm:text-[30px]">{hMin(selisihHari(x.mulai))}</strong>
          </li>
        ))}
      </ol>
      <div className="!mt-8" {...gerak({ y: 24, tunda: 240, lama: 450 })}><KalenderLomba key={ikut[0].mulai} mulai={Number(ikut[0].mulai.slice(5, 7)) - 1} lomba={ikut.map((x) => ({ kode: x.nama, tahapan: [{ nama: x.nama, tanggal: x.tanggal, mulai: x.mulai, label: x.nama.replace("Lomba ", "") }] }))} judul={`Kalender lomba ${k.namaAnak}`} /></div>
    </>
  );
}

/** Permainan tanpa layar untuk tiap level. Level yang sedang dimainkan ditandai. */
export function IdeMain() {
  const { k, l, pil } = useLombaPilihan();
  if (k.siap && !anakKecil(k.kelas)) return <KhususBunda judul="Ide Main di Rumah" />;
  const sekarang = levelSekarang(l, k.bintangAnak[l.slug]);
  return (
    <>
      <Judul judul="Ide Main di Rumah" />
      {pil}
      <ul className="grid gap-4 md:grid-cols-2">
        {l.level.map((v, i) => (
          <li key={l.slug + v.nama} className={`kartu flex items-center gap-4 p-5 shadow-angkat ${i === sekarang ? "!border-gold [box-shadow:0_0_0_1.5px_var(--gold)]" : ""}`} {...gerak({ y: 20, tunda: 60 + i * 50, lama: 450 })}>
            <img src={`/assets/anak-${v.ikon}.webp`} alt="" className="size-[84px] shrink-0 object-contain" />
            <div>
              <h2 className="flex flex-wrap items-center gap-2 text-lg font-semibold">{v.nama}{i === sekarang && <span className="tag gap-1"><Lightbulb aria-hidden size={14} />Coba hari ini</span>}</h2>
              <p className="mt-1.5 text-base">{v.tips}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
