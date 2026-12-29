import type { Lomba } from "@/data/daftar-lomba";

/** Kotak logo lomba. Lomba tanpa logo memakai inisial dengan warna dari `tanpaLogo`. */
export function LogoLomba({ lomba: l, className, tanpaLogo }: { lomba: Lomba; className: string; tanpaLogo: string }) {
  return (
    <span aria-hidden className={`relative grid shrink-0 place-items-center ${className} ${l.logo ? "border border-line bg-white" : `text-kecil font-bold ${tanpaLogo}`}`}>
      {l.logo ? <img src={`/assets/${l.logo}.png`} alt="" className="absolute inset-[11%] size-[78%] object-contain" /> : l.inisial}
    </span>
  );
}
