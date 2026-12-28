"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { TombolKilau } from "@/components/ui/TombolKilau";
import { gerak } from "@/lib/gerak";

const menu = [
  ["Daftar Lomba", "/lomba"],
  ["Berita", "/berita"],
  ["Testimoni", "/testimoni"],
  ["Paket Belajar", "/paket"],
];

// Gerak masuk hanya sekali per kunjungan, juga saat kembali dari halaman tanpa navbar ini (Masuk, halaman siswa).
let sudahMuncul = false;

export function NavbarPublik() {
  const [pertama] = useState(!sudahMuncul);
  useEffect(() => { sudahMuncul = true; }, []);
  const [buka, setBuka] = useState(false);
  const [lewatHero, setLewatHero] = useState(false);
  const lokasi = usePathname();

  // Tembus pandang setelah [data-hero] lewat di atas navbar. Halaman tanpa hero: setelah digulir 120px.
  useEffect(() => {
    const periksa = () => {
      const hero = document.querySelector("[data-hero]");
      setLewatHero(hero ? hero.getBoundingClientRect().bottom <= 74 : window.scrollY > 120);
    };
    periksa();
    window.addEventListener("scroll", periksa, { passive: true });
    window.addEventListener("resize", periksa);
    return () => {
      window.removeEventListener("scroll", periksa);
      window.removeEventListener("resize", periksa);
    };
  }, [lokasi]);

  const aktif = (href: string) => lokasi.startsWith(href);
  return (
    <header className="fixed inset-x-3 top-4 z-30 mx-auto max-w-[1066px]">
      <nav aria-label="Menu utama" className={`flex h-[58px] items-center gap-3 rounded-full pl-5 pr-2 shadow-angkat transition-[background-color,backdrop-filter] duration-300 ${lewatHero ? "bg-white/60 backdrop-blur-md" : "bg-white"}`} {...(pertama ? gerak({ y: -96, o: 1 }) : {})}>
        <Link href="/" className="flex items-center gap-2 text-lg font-bold">
          <img src="/assets/logo.svg" alt="" width={30} height={30} /><Medalis className="berkilau" />
        </Link>
        <ul className="mx-auto hidden gap-8 text-sm lg:flex">
          {menu.map(([nama, href]) => (
            <li key={href}>
                <Link href={href} aria-current={aktif(href) ? "page" : undefined}
                  className={`tautan-nav ${aktif(href) ? "font-bold text-gold-text" : ""}`}>{nama}</Link>
              </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link href="/masuk" className="tombol-sekunder hidden !min-h-10 sm:inline-flex">Masuk</Link>
          <TombolKilau href="/masuk?baru" className="!min-h-10 !px-5">Coba Gratis</TombolKilau>
          <button type="button" className="grid size-12 place-items-center lg:hidden" aria-expanded={buka}
            aria-label={buka ? "Tutup menu" : "Buka menu"} onClick={() => setBuka(!buka)}>
            {buka ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
      {buka && (
        <ul className="kartu mt-2 p-2 shadow-angkat lg:hidden">
          {[...menu, ["Masuk", "/masuk"]].map(([nama, href]) => (
            <li key={nama}>
                <Link href={href} aria-current={aktif(href) ? "page" : undefined} onClick={() => setBuka(false)}
                  className={`flex min-h-12 items-center rounded-xl px-3 ${aktif(href) ? "bg-navy-soft font-bold text-primary" : ""}`}>{nama}</Link>
              </li>
          ))}
        </ul>
      )}
    </header>
  );
}
