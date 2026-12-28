import Link from "next/link";
import { Dialog } from "@/components/ui/Dialog";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { gerak } from "@/lib/gerak";

export function DialogSelesai({ buka, benar, total, topik, awal, akhir, onTutup, onLihatSalah }: {
  buka: boolean; benar: number; total: number; topik: string; awal: number; akhir: number; onTutup: () => void; onLihatSalah: () => void;
}) {
  const salah = total - benar;
  return (
    <Dialog buka={buka} onTutup={onTutup} judulId="judul-selesai">
      <div className="space-y-4 p-6 text-center sm:p-8">
        <img src="/assets/medali-selesai.svg" alt="" width={96} className="mx-auto" {...gerak({ s: 0.2, r: -30, tunda: 150, lama: 1000, pegas: true })} />
        <div>
          <h2 id="judul-selesai" className="text-[26px] font-bold leading-tight">Latihan selesai</h2>
          <p className="mt-1 text-lg font-semibold">{benar} dari {total} benar</p>
        </div>
        <div className="rounded-xl bg-navy-soft p-4 text-left text-kecil">
          <p className="mb-2.5 flex flex-wrap justify-between gap-2"><strong className="font-semibold">Kesiapan {topik}</strong><span>{akhir > awal ? `${awal}% naik jadi ${akhir}%` : `Tetap ${awal}%`}</span></p>
          <ProgressBar persen={akhir} label={`Kesiapan ${topik}`} jalur="bg-surface" />
        </div>
        <Link href="/ringkasan" className="tombol-utama w-full">Kembali ke Ringkasan</Link>
        {salah > 0 && (
          <button type="button" onClick={onLihatSalah} className="min-h-11 text-kecil font-semibold text-primary hover:underline">
            Lihat {salah} soal yang salah
          </button>
        )}
      </div>
    </Dialog>
  );
}
