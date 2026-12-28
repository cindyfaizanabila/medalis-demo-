"use client";

import { Bot, Clock, Lock, LogOut, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Segera } from "@/components/ui/Segera";
import { jawabanPaket1, nilai } from "@/data/ujian";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";
import { BelumAda, TanpaTarget } from "./BelumAda";
import { Judul } from "./Judul";

const aturan = [
  [Clock, "20 soal, 120 menit. Timer mengikuti waktu server."],
  [TriangleAlert, "Jangan pindah tab atau aplikasi. Pada pelanggaran ke-3, ujian langsung dikumpulkan."],
  [LogOut, "Kalau keluar, timer tetap berjalan. Lanjutkan dari Dashboard."],
  [Bot, "Tutor Olimpix nonaktif selama tryout."],
] as const;

export function DaftarTryout() {
  const k = useKeadaan();
  const router = useRouter();
  const [buka, setBuka] = useState(false);
  const t = targetAktif(k);
  if (!t) return <TanpaTarget />;
  if (!t.materiAda) return <><Judul judul={`Tryout ${t.nama}`} /><BelumAda judul="Paket tryout belum diisi" teks={`Contoh tryout baru dibuat untuk OSN Matematika. Paket ${t.nama} menyusul.`} href="/ringkasan" tombol="Kembali ke Ringkasan" /></>;

  const mulai = () => { k.ubah({ ujian: { mulai: Date.now(), jawaban: {}, ragu: [], nomor: 0, langgar: 0 }, hasil: null }); router.push("/ujian"); };
  const paket2 = k.ujian ? { ket: "Sedang berjalan", aksi: <Link href="/ujian" className="tombol-utama">Lanjutkan</Link> }
    : k.hasil ? { ket: `Selesai hari ini, skor ${nilai(k.hasil.jawaban).skor}`, aksi: <><button type="button" onClick={() => setBuka(true)} className="min-h-11 px-3 text-kecil font-semibold text-primary hover:underline">Ulangi</button><Link href="/hasil/2" className="tombol-sekunder">Lihat Hasil</Link></> }
      : { ket: "Belum dikerjakan", aksi: <button type="button" onClick={() => setBuka(true)} className="tombol-utama">Mulai Tryout</button> };
  const belum = <Segera pesan="Soal paket ini belum diisi." className="tombol-sekunder">Mulai Tryout</Segera>;
  const kunci = <Link href="/paket" className="flex min-h-11 items-center gap-2 text-kecil font-semibold text-primary underline"><Lock aria-hidden size={16} />Buka dengan Premium</Link>;
  const tahap = [
    { nama: "Kabupaten/Kota", format: "20 soal, 120 menit", isi: [
      { nama: "Paket 1", ket: `Selesai 3 hari lalu, skor ${nilai(jawabanPaket1).skor}`, aksi: <Link href="/hasil/1" className="tombol-sekunder">Lihat Hasil</Link> },
      { nama: "Paket 2", ...paket2 }, { nama: "Paket 3", ket: "Belum dikerjakan", aksi: belum }, { nama: "Paket 4", ket: "Belum dikerjakan", aksi: belum },
    ] },
    { nama: "Provinsi", format: "25 soal, 150 menit", isi: [{ nama: "3 paket simulasi", ket: "", aksi: kunci }] },
    { nama: "Nasional", format: "10 soal uraian, dua hari", isi: [{ nama: "1 paket simulasi", ket: "", aksi: kunci }] },
  ];

  return (
    <>
      <Judul judul={`Tryout ${t.nama}`} teks="8 paket. Format dan waktunya mengikuti tiap tahap lomba." />
      <div className="space-y-4">
        {tahap.map((x, i) => (
          <section key={x.nama} className="kartu p-5 shadow-angkat" {...gerak({ y: 20, tunda: 60 + i * 80, lama: 450 })}>
            <h2 className="text-lg font-semibold">{x.nama}</h2><p className="mt-1 text-kecil text-muted">{x.format}</p>
            <ul className="mt-2 divide-y divide-line">
              {x.isi.map((p) => (
                <li key={p.nama} className="flex min-h-[64px] flex-wrap items-center gap-x-3 py-2.5">
                  <div className="flex-1"><h3 className="font-semibold">{p.nama}</h3>{p.ket && <p className="mt-0.5 text-kecil text-muted">{p.ket}</p>}</div>{p.aksi}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Dialog buka={buka} onTutup={() => setBuka(false)} judulId="judul-mulai">
        <div className="p-6">
          <h2 id="judul-mulai" className="text-lg font-bold leading-tight">{k.hasil ? "Ulangi Tryout Paket 2?" : "Mulai Tryout Paket 2?"}</h2>
          <ul className="mt-5 space-y-3.5">{aturan.map(([Ikon, teks]) => <li key={teks} className="flex gap-3"><Ikon aria-hidden size={20} className="mt-0.5 shrink-0 text-primary" />{teks}</li>)}</ul>
          {k.hasil && <p className="mt-4 text-kecil text-danger">Hasil Paket 2 yang lama akan diganti.</p>}
          <div className="mt-7 flex justify-end gap-3"><button type="button" className="tombol-sekunder" onClick={() => setBuka(false)}>Batal</button><button type="button" className="tombol-utama" onClick={mulai}>Mulai Sekarang</button></div>
        </div>
      </Dialog>
    </>
  );
}
