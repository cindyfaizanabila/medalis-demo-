"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { Lomba } from "@/data/daftar-lomba";

const bulanNama = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
const hari = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

export function KalenderLomba({ lomba, judul }: { lomba: Lomba[]; judul: string }) {
  const [bulan, setBulan] = useState(3); // April 2027, seperti di desain
  const awalan = `2027-${String(bulan + 1).padStart(2, "0")}-`;
  const acara = lomba
    .flatMap((l) => l.tahapan.map((t) => ({ tgl: t.mulai, nama: t.label ?? `${l.kode} ${t.nama}` })))
    .filter((a) => a.tgl.startsWith(awalan))
    .map((a) => ({ ...a, hari: Number(a.tgl.slice(8)) }))
    .sort((a, b) => a.hari - b.hari);
  const kosong = (new Date(2027, bulan, 1).getDay() + 6) % 7;
  const jumlah = new Date(2027, bulan + 1, 0).getDate();
  const kotak = [...Array(kosong).fill(0), ...Array.from({ length: jumlah }, (_, i) => i + 1)];
  while (kotak.length % 7) kotak.push(0);
  const bentuk = "tombol-bulat grid size-9 place-items-center rounded-full border border-primary disabled:opacity-40";

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="judul-bagian">{judul}</h2>
          <p className="mt-1.5 text-sm text-muted">Tanggal pelaksanaan tiap lomba. Lomba tampil di kotak tanggal berlangsungnya.</p>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Bulan sebelumnya" disabled={bulan === 0} onClick={() => setBulan(bulan - 1)} className={`${bentuk} bg-surface text-primary`}><ChevronLeft aria-hidden size={18} /></button>
          <p aria-live="polite" className="w-[130px] text-center text-base font-semibold">{bulanNama[bulan]} 2027</p>
          <button type="button" aria-label="Bulan berikutnya" disabled={bulan === 11} onClick={() => setBulan(bulan + 1)}
            className={`${bentuk} bg-primary text-on-dark`}><ChevronRight aria-hidden size={18} /></button>
        </div>
      </div>

      <table className="kartu mt-4 hidden w-full table-fixed border-separate border-spacing-0 overflow-hidden md:table">
        <caption className="sr-only">Lomba bulan {bulanNama[bulan]} 2027</caption>
        <thead><tr className="bg-navy-soft text-kecil">{hari.map((h) => <th key={h} scope="col" className="h-10 font-semibold">{h}</th>)}</tr></thead>
        <tbody>
          {Array.from({ length: kotak.length / 7 }, (_, m) => (
            <tr key={m}>
              {kotak.slice(m * 7, m * 7 + 7).map((t, i) => (
                <td key={i} className={`h-[78px] border-t border-line p-2 align-top text-kecil font-semibold ${i ? "border-l" : ""} ${t ? "" : "bg-bg"}`}>
                  {t > 0 && t}
                  {t > 0 && acara.filter((a) => a.hari === t).map((a) => (
                    <span key={a.nama} className="mt-1.5 block rounded-md bg-primary px-2 py-1 leading-tight text-on-dark">{a.nama}</span>
                  ))}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Layar kecil: tujuh kolom terlalu sempit, jadi berupa daftar. */}
      <ul className="kartu mt-4 divide-y divide-line px-4 md:hidden">
        {acara.map((a) => (
          <li key={a.nama} className="flex min-h-12 items-center gap-4 text-sm"><strong className="w-16">{a.hari} {bulanNama[bulan].slice(0, 3)}</strong>{a.nama}</li>
        ))}
      </ul>
      {!acara.length && <p className="mt-4 text-muted">Tidak ada lomba di bulan ini.</p>}
    </section>
  );
}
