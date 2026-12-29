import Link from "next/link";
import { Medalis } from "@/components/ui/Medalis";
import { TombolKilau } from "@/components/ui/TombolKilau";
import { gerak } from "@/lib/gerak";

const pintasan = [
  ["pintas-materi", "Materi Lengkap"],
  ["pintas-tryout", "Tryout Terbaru"],
  ["pintas-laporan", "Laporan Belajar"],
  ["pintas-ai", "Belajar dengan AI"],
];

export function Hero() {
  return (
    <div className="relative">
      <section data-hero className="relative overflow-hidden">
        <img src="/assets/hero-lengkung.svg" alt="" className="absolute inset-0 size-full" />
        <div className="relative mx-auto max-w-[1000px] px-4 pt-28 lg:min-h-[672px] lg:px-0 lg:pt-[178px]">
          <div className="relative z-10 lg:w-[427px]">
            <h1 className="text-4xl font-bold leading-[1.2] lg:text-[42px]">
              {["Persiapkan", <><span className="text-gold">Olimpiade</span> Kamu</>, "secara Online"].map((baris, i) => (
                <span key={i} className="block" {...gerak({ x: -70, tunda: 160 + i * 95, lama: 800 })}>{baris} </span>
              ))}
            </h1>
            <p className="mt-4 leading-relaxed text-muted" {...gerak({ y: 26, tunda: 480 })}>
              Tempat belajar lomba terbesar di Indonesia. Raih juara bersama dengan <Medalis className="font-bold" />
            </p>
            <div className="mt-6 flex flex-wrap gap-3.5" {...gerak({ y: 26, tunda: 600 })}>
              <TombolKilau href="/masuk?baru">Coba Gratis</TombolKilau>
              <Link href="/lomba" className="tombol-sekunder !bg-transparent">Lihat daftar lomba</Link>
            </div>
          </div>
          {/* Foto dan lingkaran: posisi mengikuti gambar, dalam persen. */}
          <div aria-hidden className="relative mb-7 mt-6 aspect-[747/509] lg:absolute lg:-right-[13%] lg:top-[78px] lg:my-0 lg:w-[75%]">
            <span className="absolute left-[18.6%] top-[10.4%] aspect-square w-[64.7%] rounded-full border-2 border-gold" {...gerak({ s: 0.7, tunda: 260, lama: 1200 })} />
            <img src="/assets/hero-lingkaran.svg" alt="" className="absolute left-[21%] top-[14%] w-[59.7%]" {...gerak({ s: 0, o: 1, tunda: 120, lama: 1000, pegas: true })} />
            <img src="/assets/hero-foto.png" alt="" className="foto-hero relative size-full origin-bottom object-contain" {...gerak({ x: 280, r: 10, tunda: 300, lama: 1300, pegas: true })} />
          </div>
        </div>
      </section>
      <ul className="relative z-10 mx-auto mt-4 grid max-w-[1000px] grid-cols-2 gap-4 px-4 lg:-mt-8 lg:grid-cols-4 lg:px-0">
        {pintasan.map(([ikon, nama], i) => (
          <li key={ikon} className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-[18px] bg-surface px-3 py-5 text-center text-base font-bold leading-snug shadow-angkat sm:text-lg sm:leading-snug"
            {...gerak({ y: 90, tunda: 720 + i * 95, lama: 900, pegas: true })}>
            <img src={`/assets/${ikon}.svg`} alt="" width={72} height={72} {...gerak({ s: 0.1, r: -25, tunda: 980 + i * 95, lama: 900, pegas: true })} />{nama}
          </li>
        ))}
      </ul>
    </div>
  );
}
