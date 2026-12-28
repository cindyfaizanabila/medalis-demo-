import { Calendar } from "lucide-react";
import Link from "next/link";
import type { Paket } from "@/data/lomba";

export function KartuPaket({ paket, tombol, href }: { paket: Paket; tombol: "utama" | "sekunder"; href: string }) {
  const { foto } = paket;
  return (
    <article className="kartu naik relative flex h-full flex-col shadow-angkat">
      <div className={`relative h-44 overflow-hidden rounded-t-[15px] p-4 ${paket.warna}`}>
        <span aria-hidden className="absolute -right-12 -top-12 size-40 rounded-full [background:rgba(255,255,255,.25)]" />
        <img src={`/assets/${foto.src}.png`} alt="" width={foto.lebar} height={foto.tinggi}
          className="absolute max-w-none" style={{ top: foto.atas, right: foto.kanan }} />
        <img src="/assets/lengkung-kartu.svg" alt="" className="absolute inset-x-0 -bottom-px h-[22px] w-full" />
        <h3 className="relative mt-8 max-w-[75%] text-lg font-bold leading-snug">{paket.nama}</h3>
        <p className="relative mt-3 flex items-center gap-2 text-kecil">
          <Calendar aria-hidden size={14} />{paket.tanggal}
        </p>
      </div>
      {/* medali menonjol di atas kartu */}
      <img src={`/assets/${paket.medali}.svg`} alt="" className="absolute -right-4 -top-12 w-[104px]" />
      <div className="flex flex-1 flex-col gap-3 p-3.5">
        <ul className="flex-1 space-y-1 text-kecil">
          {paket.lomba.map((l) => <li key={l}>• {l}</li>)}
        </ul>
        <Link href={href} className={`w-full ${tombol === "utama" ? "tombol-utama" : "tombol-sekunder"}`}>Lihat Paket</Link>
      </div>
    </article>
  );
}
