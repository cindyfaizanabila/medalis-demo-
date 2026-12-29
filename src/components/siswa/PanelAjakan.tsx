import { Flag } from "lucide-react";
import Link from "next/link";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { gerak } from "@/lib/gerak";

export type IsiPanel = { judul: string; label?: string; persen?: number; angka?: string; kanan?: string; teks?: string; tombol: string; href: string };

/** Panel ajakan: progres dan tombol di kiri, `kotak` angka di tengah, gambar di kanan. `kecil` untuk dashboard (ungu, gambar bulan); selain itu untuk ringkasan lomba (toska, gambar buku). */
export function PanelAjakan({ isi, kotak = [], kecil, onKlik }: { isi: IsiPanel; kecil?: boolean; kotak?: { besar: string; bawah?: string }[]; onKlik?: () => void }) {
  return (
    <section className={`relative overflow-hidden rounded-2xl p-4 ${kecil ? "panel-malam sm:pr-[208px]" : "panel-toska sm:p-5 sm:pr-[196px]"}`} {...gerak({ y: 20, tunda: 60, lama: 450 })}>
      {kecil
        ? <img src="/assets/bulan-teropong.webp" alt="" width={760} height={665} className="absolute right-3 top-3 w-[84px] sm:right-4 sm:top-1/2 sm:w-[176px] sm:-translate-y-1/2" />
        : <img src="/assets/buku-belajar.webp" alt="" width={700} height={790} className="absolute right-4 top-2 w-[70px] sm:right-6 sm:top-1/2 sm:w-[148px] sm:-translate-y-1/2" />}
      <h2 className={`relative pr-24 font-semibold leading-tight max-sm:min-h-[62px] sm:pr-0 ${kecil ? "text-lg" : "text-[20px] lg:text-[22px]"}`}>{isi.judul}<Flag aria-hidden size={kecil ? 17 : 20} className="ml-2 inline align-[-2px] text-gold-text" /></h2>
      <div className={`relative grid gap-3 ${kecil ? "mt-3" : "mt-4"} ${!kotak.length ? "" : kecil ? "md:grid-cols-[1fr_150px] xl:grid-cols-[1fr_175px]" : "md:grid-cols-[1fr_140px] xl:grid-cols-[1fr_170px]"}`}>
        <div className={`panel-kaca flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl px-4 ${kecil ? "py-3 sm:min-h-[94px]" : "py-4 sm:px-5"}`}>
          <div className="min-w-[200px] flex-1">
            {isi.persen !== undefined && (
              <>
                <p className={`font-semibold ${kecil ? "" : "text-lg"}`}>{isi.label}</p>
                <div className="mt-1.5 flex items-center gap-3">
                  <div className="flex-1"><ProgressBar persen={isi.persen} label={isi.label ?? isi.judul} jalur="bg-white/25" /></div>
                  <p className={`whitespace-nowrap ${kecil ? "" : "text-base"}`}><strong>{isi.angka}</strong> {isi.kanan}</p>
                </div>
              </>
            )}
            {isi.teks && <p className={kecil ? "mt-1.5 text-kecil" : "mt-2 text-base"}>{isi.teks}</p>}
          </div>
          <Link href={isi.href} className={`tombol-utama max-sm:w-full ${kecil ? "" : "!min-h-11 !px-6 !text-sm"}`} onClick={onKlik}>{isi.tombol}</Link>
        </div>
        {kotak.length > 0 && (
          <div className={`grid gap-2.5 ${kotak.length > 1 ? "grid-cols-2" : ""}`}>
            {kotak.map((x) => (
              <p key={x.besar} className={`flex flex-col items-center justify-center panel-kaca rounded-xl px-2 text-center ${kecil ? "py-2.5" : "min-h-[92px] py-3"}`}>
                <strong className={`leading-none ${/^(H-)?\d+$/.test(x.besar) ? "text-[38px]" : "text-lg"}`}>{x.besar}</strong>{x.bawah && <> <span className={`mt-1 text-muted ${kecil ? "text-kecil" : "text-sm"}`}>{x.bawah}</span></>}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
