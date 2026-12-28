import { gerak } from "@/lib/gerak";

/** Judul halaman siswa. `children` tampil di kanan. */
export function Judul({ judul, teks, children }: { judul: string; teks?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <div className="relative z-10 flex flex-wrap items-center justify-between gap-4" {...gerak({ y: 20, lama: 450 })}>
      <div>
        <h1 className="text-xl font-bold leading-tight lg:text-[22px]">{judul}</h1>
        {teks && <p className="mt-1.5 text-muted">{teks}</p>}
      </div>
      {children}
    </div>
  );
}
