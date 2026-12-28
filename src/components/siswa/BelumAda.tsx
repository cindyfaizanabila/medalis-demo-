import Link from "next/link";

export function BelumAda({ judul, teks, href, tombol }: { judul: string; teks: string; href: string; tombol: string }) {
  return (
    <div className="kartu p-6 text-center shadow-angkat">
      <h2 className="text-lg font-semibold">{judul}</h2>
      <p className="mx-auto mt-2 max-w-[520px] text-muted">{teks}</p>
      <Link href={href} className="tombol-utama mt-5">{tombol}</Link>
    </div>
  );
}

/** Dipakai saat siswa membuka halaman lomba tetapi belum punya target. */
export const TanpaTarget = () => (
  <BelumAda judul="Pilih lomba dulu" teks="Halaman ini mengikuti lomba targetmu. Tambahkan satu lomba untuk membukanya." href="/jelajah" tombol="Lihat Semua Lomba" />
);
