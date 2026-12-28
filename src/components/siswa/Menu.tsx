"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { Bot, ChartColumn, Compass, LayoutDashboard, Moon, Plus, Trophy, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Segera } from "@/components/ui/Segera";
import { siswa } from "@/data/siswa";
import { useKeadaan } from "@/lib/keadaan";
import { halamanLomba, infoTarget, targetAktif } from "@/lib/target";
import { FotoSiswa } from "./FotoSiswa";
import { BATAS_TARGET } from "./LombaTarget";

type Baris = [string, LucideIcon, string];
const umum: Baris[] = [["Lomba Saya", Trophy, "/lomba-saya"], ["Jelajah Lomba", Compass, "/jelajah"], ["Ringkasan Hasil", ChartColumn, "/ringkasan-hasil"]];
const baris = "relative flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-kecil transition-colors duration-150 lg:min-h-9";
const judul = "mt-3 border-t border-line px-3 pb-1 pt-3 text-kecil text-muted";

/** Isi menu siswa, dipakai di sidebar dan menu layar kecil. Rincian tiap lomba ada di NavbarLomba. */
export function Menu({ onPilih }: { onPilih?: () => void }) {
  const lokasi = usePathname();
  const k = useKeadaan();
  const nav = useRef<HTMLElement>(null);
  const [penanda, setPenanda] = useState<{ atas: number; tinggi: number } | null>(null);
  const cocok = (href: string) => lokasi === href || lokasi.startsWith(`${href}/`);
  const diLomba = halamanLomba(lokasi);
  const aktif = targetAktif(k)?.lomba.slug;

  // Satu penanda yang bergeser ke menu aktif.
  useEffect(() => {
    const ukur = () => {
      const a = nav.current?.querySelector<HTMLElement>("[aria-current]");
      setPenanda(a ? { atas: a.offsetTop, tinggi: a.offsetHeight } : null);
    };
    ukur();
    const o = new ResizeObserver(ukur);
    if (nav.current) o.observe(nav.current);
    return () => o.disconnect();
  }, [lokasi, aktif, k.target.length]);

  const tampil = ([nama, Ikon, href]: Baris) => (
    <Link key={href} href={href} aria-current={cocok(href) ? "page" : undefined}
      className={`${baris} ${cocok(href) ? "font-bold text-primary" : "hover:bg-bg"}`}>
      <Ikon aria-hidden size={17} className={cocok(href) ? "" : "text-muted"} />{nama}
    </Link>
  );

  return (
    <>
      <nav ref={nav} aria-label="Menu siswa" className="relative mt-3 flex-1">
        {penanda && <span aria-hidden className="absolute inset-x-0 top-0 rounded-xl bg-navy-soft transition-transform duration-300 ease-out" style={{ transform: `translateY(${penanda.atas}px)`, height: penanda.tinggi }} />}
        {tampil(["Dashboard", LayoutDashboard, "/dashboard"])}
        <p className={judul}>Lomba</p>
        {k.target.map((t) => {
          const i = infoTarget(t, k), ini = diLomba && t.slug === aktif;
          return (
            <Link key={t.slug} href="/ringkasan" aria-current={ini ? "true" : undefined} onClick={() => { k.ubah({ aktif: t.slug }); onPilih?.(); }}
              className={`${baris} py-1.5 !gap-2.5 !px-2 ${ini ? "text-primary" : "hover:bg-bg"}`}>
              <LogoLomba lomba={i.lomba} className="size-8 rounded-lg" tanpaLogo={`text-ink ${i.lomba.warna}`} />
              <span className={`flex-1 leading-tight ${ini ? "font-bold" : "font-medium"}`}>{i.nama}<span className="mt-0.5 block font-normal text-muted">{i.hari} hari lagi</span></span>
            </Link>
          );
        })}
        {k.target.length < BATAS_TARGET && <Link href="/jelajah" className={`${baris} font-semibold text-primary hover:bg-bg`}><Plus aria-hidden size={17} />Tambah lomba</Link>}
        <p className={judul}>Umum</p>
        {umum.map(tampil)}
        <Segera className={`${baris} hover:bg-bg`}><Bot aria-hidden size={17} className="text-muted" />Tutor Olimpix</Segera>
      </nav>
      <button type="button" role="switch" aria-checked={k.gelap} onClick={() => k.ubah({ gelap: !k.gelap })} className={`${baris} mt-3 shrink-0 hover:bg-bg`}>
        <Moon aria-hidden size={17} className="text-muted" /><span className="flex-1">Mode gelap</span>
        <span aria-hidden className={`flex h-5 w-9 items-center rounded-full p-0.5 transition-colors duration-200 ${k.gelap ? "bg-gold" : "bg-muted"}`}><span className={`size-4 rounded-full bg-white transition-transform duration-200 ${k.gelap ? "translate-x-4" : ""}`} /></span>
      </button>
      <Link href="/paket" className="tombol-sekunder mt-2 lg:!min-h-9 !min-h-11 w-full shrink-0 !text-kecil">Buka Premium</Link>
      <div className="mt-3 flex items-center gap-2.5 text-kecil">
        <FotoSiswa />
        <p className="flex-1 font-bold leading-snug">{siswa.nama}<span className="block font-normal text-muted">{siswa.paket}</span></p>
        <Link href="/" className="flex min-h-11 items-center px-1 font-semibold text-primary hover:underline">Keluar</Link>
      </div>
    </>
  );
}
