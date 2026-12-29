import { gerak } from "@/lib/gerak";

/** Judul halaman siswa. `children` tampil di kanan. */
export function Judul({ judul, children }: { judul: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4" {...gerak({ y: 20, lama: 450 })}>
      <h1 className="judul-halaman text-2xl font-bold leading-tight lg:text-[28px]">{judul}</h1>
      {children}
    </div>
  );
}
