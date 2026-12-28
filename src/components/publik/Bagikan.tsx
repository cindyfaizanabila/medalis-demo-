"use client";

/** Tombol berbagi. Alamatnya diambil saat ditekan, jadi selalu sesuai domain yang dibuka. */
const tujuan = {
  WhatsApp: (u: string, j: string) => `https://wa.me/?text=${j}%20${u}`,
  Facebook: (u: string) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  X: (u: string, j: string) => `https://x.com/intent/post?text=${j}&url=${u}`,
  LinkedIn: (u: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
};
type Nama = keyof typeof tujuan;

export function Bagikan({ judul, pilihan, berteks = false }: { judul: string; pilihan: Nama[]; berteks?: boolean }) {
  return pilihan.map((n) => (
    <button key={n} type="button" aria-label={`Bagikan ke ${n}`}
      onClick={() => window.open(tujuan[n](encodeURIComponent(location.href), encodeURIComponent(judul)), "_blank", "noopener")}
      className={`flex min-h-11 items-center gap-1.5 text-kecil ${berteks ? "rounded-full border border-line bg-surface px-4 hover:border-primary" : "min-w-9 justify-center"}`}>
      <img src={`/assets/ikon-${n.toLowerCase()}.svg`} alt="" width={berteks ? 18 : 22} height={berteks ? 18 : 22} />{berteks && n}
    </button>
  ));
}
