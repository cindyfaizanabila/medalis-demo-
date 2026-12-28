import Link from "next/link";
import type { Artikel } from "@/data/artikel";

/** Kartu bergambar penuh dengan judul di atas foto. */
export function KartuArtikel({ a, className = "", besar = false }: { a: Artikel; className?: string; besar?: boolean }) {
  return (
    <Link href={`/berita/${a.slug}`} className={`naik group relative flex flex-col items-start justify-end overflow-hidden rounded-2xl p-4 text-on-dark ${className}`}>
      <img src={`/assets/${a.gambar}`} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent [--tw-gradient-from-position:8%] [--tw-gradient-to-position:75%]" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[rgba(11,21,48,.8)] to-transparent" />
      <span className="tag relative font-semibold">{a.kategori}</span>
      <strong className={`relative mt-2 leading-snug ${besar ? "text-xl lg:text-2xl" : "text-base lg:text-lg"}`}>{a.judul}</strong>
      {a.tanggal && <span className="relative mt-2 text-kecil">Contoh, {a.tanggal}</span>}
    </Link>
  );
}

/** Baris kecil: gambar di kiri, judul di kanan. */
export function BarisArtikel({ a, kategori = false }: { a: Artikel; kategori?: boolean }) {
  return (
    <Link href={`/berita/${a.slug}`} className="group flex items-start gap-3">
      <img src={`/assets/${a.gambar}`} alt="" className="h-[72px] w-24 shrink-0 rounded-xl object-cover" />
      <span>
        <strong className="block text-[15px] font-semibold leading-snug group-hover:underline">{a.judul}</strong>
        <span className="mt-1 block text-kecil text-muted">{kategori && `${a.kategori}, `}Contoh, {a.tanggal}</span>
      </span>
    </Link>
  );
}
