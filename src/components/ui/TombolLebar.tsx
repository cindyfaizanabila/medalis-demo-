import Link from "next/link";

/** Lingkaran berpanah di kiri tulisan. Saat disentuh kursor atau ditekan, lingkarannya melebar sampai memenuhi tulisan.
    Warna diatur lewat --isi (lingkaran), --tulis (panah dan tulisan di atasnya), dan --dasar (tulisan awal). */
export function TombolLebar({ href, label, className = "", children }: { href: string; label?: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} aria-label={label} className={`tombol-lebar ${className}`}>
      <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path className="batang-panah" d="M4 12h15" /><path d="m12 5 7 7-7 7" />
      </svg>
      {children}
    </Link>
  );
}
