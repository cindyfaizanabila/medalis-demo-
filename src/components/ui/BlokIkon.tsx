import type { LucideIcon } from "lucide-react";

/** Blok warna miring dengan ikon putih di sisi kiri kartu. Kartunya perlu `group/kartu` dan `overflow-hidden`. */
export const BlokIkon = ({ ikon: Ikon, warna, className = "w-[78px]" }: { ikon: LucideIcon; warna: string; className?: string }) => (
  <span aria-hidden className={`relative shrink-0 self-stretch ${className}`}>
    <span className="absolute inset-0 opacity-40 [clip-path:polygon(0_0,74%_0,100%_55%,84%_100%,0_100%)]" style={{ background: warna }} />
    <span className="absolute inset-0 grid place-items-center pr-3.5 text-white [clip-path:polygon(0_0,66%_0,92%_55%,76%_100%,0_100%)]" style={{ background: `radial-gradient(circle at 18% 22%, rgba(255,255,255,.28) 0 6px, transparent 7px), radial-gradient(circle at 62% 84%, rgba(255,255,255,.2) 0 5px, transparent 6px), ${warna}` }}>
      <Ikon size={26} strokeWidth={2.2} className="transition-transform duration-300 ease-out group-hover/kartu:-rotate-6 group-hover/kartu:scale-[1.18]" />
    </span>
  </span>
);
