import { TombolLebar } from "@/components/ui/TombolLebar";
import { beritaBeranda } from "@/data/berita";
import { gerak } from "@/lib/gerak";

export function Berita() {
  return (
    <section data-adegan id="berita" className="mx-auto max-w-[1028px] px-4 py-16">
      <div className="flex flex-wrap items-center gap-3" {...gerak({ y: 40 })}>
        <h2 className="text-[26px] font-bold lg:text-[28px]">Berita terbaru</h2>
        <span className="tag">Contoh</span>
        <TombolLebar href="/berita" className="ml-auto">Lihat semua</TombolLebar>
      </div>
      <ul className="mt-6 grid gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {beritaBeranda.map((b, i) => (
          <li key={b.gambar} className="relative flex flex-col" {...gerak({ x: 170, tunda: 150 + i * 130, lama: 950 })}>
            <p className="absolute left-0 top-0 z-10 flex items-center gap-2 rounded-xl border border-line bg-surface py-2 pl-2 pr-3 text-kecil font-bold shadow-angkat">
              <img src="/assets/ikon-berita.svg" alt="" width={25} height={25} />{b.kategori}
            </p>
            <div className="relative px-3 pt-9">
              <img src={`/assets/${b.gambar}`} alt="" className="h-60 w-full rounded-2xl object-cover" />
              <h3 className="absolute -bottom-6 left-4 right-0 rounded-xl border border-line bg-surface px-3.5 py-3 text-sm font-bold text-primary shadow-angkat">{b.judul}</h3>
            </div>
            <div className={`mt-4 flex flex-1 flex-col items-start gap-2 rounded-xl px-4 pb-4 pt-8 ${b.warna}`}>
              <p className={`line-clamp-3 text-kecil ${b.teks}`}>{b.ringkas}</p>
              <TombolLebar href={`/berita/${b.slug}`} label={`Baca Berita: ${b.judul}`} className={`kecil mt-auto ${b.tombol}`}>Baca Berita</TombolLebar>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
