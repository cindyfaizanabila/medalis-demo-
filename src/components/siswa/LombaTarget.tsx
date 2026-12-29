"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { Plus, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { hMin } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { infoTarget, type InfoTarget } from "@/lib/target";

export const BATAS_TARGET = 3;
const bahaya = "tombol border-danger bg-surface text-danger hover:bg-bg";

/** Kartu lomba target. Lebar kartunya tetap, berapa pun jumlahnya. Dengan `edit`, tombolnya menjadi hapus. Dengan `tambah`, ada kotak untuk menambah lomba. */
export function DeretTarget({ edit = false, tambah = false }: { edit?: boolean; tambah?: boolean }) {
  const k = useKeadaan();
  const router = useRouter();
  const [hapus, setHapus] = useState<InfoTarget | null>(null);
  const sisa = BATAS_TARGET - k.target.length;
  const kotak = tambah && sisa > 0 && !edit;
  const buang = () => {
    const target = k.target.filter((t) => t.slug !== hapus?.lomba.slug);
    k.ubah({ target, aktif: target.some((t) => t.slug === k.aktif) ? k.aktif : target[0]?.slug ?? "" });
    setHapus(null);
  };

  return (
    <>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {k.target.map((t, i) => {
          const l = infoTarget(t, k);
          return (
            <li key={t.slug} className="grid" {...gerak({ y: 24, tunda: 120 + i * 70, lama: 450 })}>
              <article className="kartu naik flex flex-col overflow-hidden shadow-angkat">
                <div className="relative">
                <div className={`relative flex min-h-[76px] items-center gap-3 overflow-hidden py-3 pl-4 pr-[132px] ${l.lomba.warna}`}>
                  <span aria-hidden className="absolute -bottom-10 -right-4 size-20 rounded-full [background:rgba(255,255,255,.25)]" />
                  <LogoLomba lomba={l.lomba} className="relative size-11 rounded-xl" tanpaLogo="bg-surface" />
                  <h3 className="relative text-lg font-semibold">{l.nama}</h3>
                </div>
                {/* Angkanya menembus batas: setengah di warna lomba, setengah di bagian putih. */}
                <span aria-hidden className="kotak-kaca absolute bottom-0 right-3 translate-y-1/2 rounded-2xl px-3 py-1"><strong className="angka-tembus block whitespace-nowrap text-[36px] leading-none">{hMin(l.hari)}</strong></span>
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-4 pt-9">
                  <p className="text-muted first-letter:uppercase">{l.sebutan}, {l.tahap.tanggal.replace(" 2027", "")}<span className="sr-only">, {hMin(l.hari)}</span></p>
                  <p className="flex justify-between"><span>Kesiapan</span><strong>{l.kesiapan}%</strong></p>
                  <ProgressBar persen={l.kesiapan} label={`Kesiapan ${l.nama}`} />
                  <p className="flex-1 rounded-xl bg-navy-soft p-3">Langkah berikutnya: {l.langkah.judul}</p>
                  {edit
                    ? <button type="button" className={bahaya} onClick={() => setHapus(l)}>Hapus dari target</button>
                    : <button type="button" className={`tombol tombol-warna ${l.lomba.warna}`} onClick={() => { k.ubah({ aktif: t.slug }); router.push("/ringkasan"); }}>Buka Persiapan</button>}
                </div>
              </article>
            </li>
          );
        })}
        {kotak && (
          <li className={sisa === 2 ? "xl:col-span-2" : sisa === 3 ? "md:col-span-2 xl:col-span-3" : "max-xl:md:col-span-2"} {...gerak({ y: 24, tunda: 260, lama: 450 })}>
            <Link href="/jelajah" className="group flex size-full min-h-44 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-primary text-kecil transition-colors duration-200 hover:bg-navy-soft">
              <Plus aria-hidden className="text-primary transition-transform duration-200 group-hover:rotate-90" size={28} />
              <strong className="text-sm font-semibold">Tambah lomba</strong>
              <span className="text-muted">Sisa {sisa} tempat</span>
            </Link>
          </li>
        )}
      </ul>
      <Dialog buka={!!hapus} onTutup={() => setHapus(null)} judulId="judul-hapus" className="!w-[min(440px,92vw)]">
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <h2 id="judul-hapus" className="text-lg font-semibold">Hapus {hapus?.nama} dari target?</h2>
            <button type="button" aria-label="Tutup" onClick={() => setHapus(null)} className="-mr-3 -mt-2.5 grid size-12 shrink-0 place-items-center"><X size={20} /></button>
          </div>
          <p className="mt-1 text-muted">Progresmu tetap tersimpan dan kembali kalau kamu menambahkannya lagi.</p>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" className="tombol-sekunder" onClick={() => setHapus(null)}>Batal</button>
            <button type="button" className={bahaya} onClick={buang}>Hapus</button>
          </div>
        </div>
      </Dialog>
    </>
  );
}

export function LombaTarget() {
  const { target } = useKeadaan();
  if (!target.length) return null;
  return (
    <section>
      <div className="mb-3 flex items-center gap-2">
        <h2 className="text-lg font-semibold">Lomba target</h2>
        <Link href="/lomba-saya" className="ml-auto flex min-h-11 items-center font-semibold text-primary hover:underline">Kelola</Link>
      </div>
      <DeretTarget />
    </section>
  );
}
