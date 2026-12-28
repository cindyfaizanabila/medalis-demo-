import { Sparkle } from "lucide-react";
import Link from "next/link";

/** Tombol gradien emas. Saat disentuh kursor, muncul bintang dan kilau yang berputar di tepinya. */
export function TombolKilau({ href, className = "", children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`tombol-utama tombol-kilau ${className}`}>
      <span aria-hidden className="bintang"><Sparkle size={13} fill="currentColor" /><Sparkle size={8} fill="currentColor" /></span>
      <span className="tulisan">{children}</span>
    </Link>
  );
}
