import { Medalis } from "@/components/ui/Medalis";
import { namaTarget, type Lomba } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";

/** Topik dan jumlah modul, latihan, tryout untuk satu bidang. */
export function IsiPersiapan({ lomba, bidang, children }: { lomba: Lomba; bidang: string; children?: React.ReactNode }) {
  const isi = lomba.persiapan[bidang];
  const angka = isi && [[isi.modul, "modul"], [isi.latihan, "latihan topik"], [isi.tryout, "tryout"]].filter(([n]) => n);
  return (
    <section data-adegan>
      <h2 className="judul-bagian" {...gerak({ y: 30 })}>Persiapan {namaTarget(lomba, bidang)} di <Medalis /></h2>
      <div className="kartu mt-4 flex flex-col gap-6 p-5 sm:p-6 md:flex-row md:justify-between" {...gerak({ y: 50, tunda: 120 })}>
        {isi ? (
          <div>
            <h3 className="text-sm font-semibold">Topik yang dipelajari</h3>
            {isi.topik.length > 0
              ? <ul className="mt-3 flex flex-wrap gap-2">{isi.topik.map((t) => <li key={t} className="rounded-full bg-navy-soft px-3 py-1 text-kecil text-primary">{t}</li>)}</ul>
              : <p className="mt-2 text-sm text-muted">Daftar topik {bidang} belum diisi.</p>}
            <dl className="mt-5 flex gap-8">
              {angka?.map(([n, nama]) => (
                <div key={nama} className="flex flex-col-reverse">
                  <dt className="mt-1 text-kecil text-muted">{nama}</dt><dd className="text-2xl font-bold leading-none">{n}</dd>
                </div>
              ))}
            </dl>
          </div>
        ) : <p className="text-sm text-muted">Rincian persiapan lomba ini belum diisi.</p>}
        {children && <div className="md:w-[250px]">{children}</div>}
      </div>
    </section>
  );
}
