import { TeksMedalis } from "@/components/ui/Medalis";
import { tahapDekat, type Lomba } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";

export function TahapanLomba({ lomba, bidang }: { lomba: Lomba; bidang: string }) {
  const dekat = tahapDekat(lomba);
  return (
    <section data-adegan>
      <h2 className="judul-bagian" {...gerak({ y: 30 })}>Tahapan {lomba.judul}</h2>
      <ol className="kartu mt-4 overflow-hidden">
        {lomba.tahapan.map((t, i) => (
          <li key={t.nama} className={`flex min-h-[72px] items-center gap-4 border-line px-4 py-3 sm:gap-5 sm:px-6 ${i ? "border-t" : ""} ${t === dekat ? "bg-navy-soft" : ""}`} {...gerak({ x: -40, tunda: 120 + i * 90 })}>
            <span aria-hidden className={`grid size-7 shrink-0 place-items-center rounded-full text-kecil font-semibold text-primary ${t === dekat ? "bg-surface" : "bg-navy-soft"}`}>{i + 1}</span>
            <div className="flex-1">
              <h3 className="flex flex-wrap items-center gap-2 text-base font-semibold">{t.nama}
                {t === dekat && <span className="rounded-full bg-primary px-2.5 py-1 text-kecil font-medium text-on-dark">Tahap berikutnya</span>}
              </h3>
              {t.format?.[bidang] && <p className="mt-0.5 text-kecil text-muted">{t.format[bidang]}</p>}
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{t.tanggal}</p>
              {t.tempat && <span className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-kecil ${t === dekat ? "bg-surface" : "bg-navy-soft"}`}>{t.tempat}</span>}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-kecil text-muted"><TeksMedalis teks={lomba.catatan} /></p>
    </section>
  );
}
