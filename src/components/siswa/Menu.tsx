"use client";

import { LogoLomba } from "@/components/ui/LogoLomba";
import { CalendarDays, ChartColumn, Compass, Lightbulb, LayoutDashboard, Plus, Settings, Trophy, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IkonTutor } from "@/components/ui/BurungApi";
import { TombolKilau } from "@/components/ui/TombolKilau";
import { Olimpix } from "@/components/ui/Olimpix";
import { anakKecil } from "@/data/anak";
import { siswa } from "@/data/siswa";
import { useKeadaan } from "@/lib/keadaan";
import { halamanLomba, infoTarget, targetAktif } from "@/lib/target";
import { FotoSiswa } from "./FotoSiswa";
import { BATAS_TARGET } from "./LombaTarget";

type Baris = [string, LucideIcon | null, string]; // tanpa ikon: pakai burung Tutor
const umum: Baris[] = [["Tutor Olimpix", null, "/tutor-olimpix"], ["Lomba Saya", Trophy, "/lomba-saya"], ["Jelajah Lomba", Compass, "/jelajah"], ["Ringkasan Hasil", ChartColumn, "/ringkasan-hasil"], ["Pengaturan", Settings, "/pengaturan"]];
/** Menu akun orang tua. Lombanya sendiri dibuka dari dashboard. */
const menuBunda: Baris[] = [["Perkembangan", ChartColumn, "/perkembangan"], ["Jadwal Lomba", CalendarDays, "/jadwal-lomba"], ["Ide Main di Rumah", Lightbulb, "/ide-main"]];
const baris = "baris-menu relative flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-base transition-colors duration-150";
const judul = "judul-menu mt-3 border-t border-line px-3 pb-1 pt-3 text-kecil text-muted";

/** Isi menu siswa, dipakai di sidebar dan menu layar kecil. Rincian tiap lomba ada di NavbarLomba. */
export function Menu({ onPilih }: { onPilih?: () => void }) {
  const lokasi = usePathname();
  const k = useKeadaan();
  const nav = useRef<HTMLElement>(null);
  const [penanda, setPenanda] = useState<{ atas: number; tinggi: number } | null>(null);
  const bunda = anakKecil(k.kelas);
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
  }, [lokasi, aktif, k.target.length, bunda]);

  const tampil = ([nama, Ikon, href]: Baris) => (
    <Link key={href} href={href} title={nama} aria-current={cocok(href) ? "page" : undefined}
      className={`${baris} ${cocok(href) ? "font-bold text-primary" : "hover:bg-bg"}`}>
      {Ikon ? <Ikon aria-hidden size={20} className={cocok(href) ? "" : "text-muted"} /> : <IkonTutor className="-mx-1 size-7" />}{Ikon ? nama : <Olimpix />}
    </Link>
  );

  return (
    <>
      <nav ref={nav} aria-label="Menu siswa" className={`relative mt-3 flex-1 ${bunda ? "" : "khusus-siswa"}`}>
        {penanda && <span aria-hidden className="absolute inset-x-0 top-0 rounded-xl bg-navy-soft transition-transform duration-300 ease-out" style={{ transform: `translateY(${penanda.atas}px)`, height: penanda.tinggi }} />}
        {tampil(["Dashboard", LayoutDashboard, "/dashboard"])}
        <p className={judul}>{bunda ? `Belajar ${k.namaAnak}` : "Lomba"}</p>
        {bunda && menuBunda.map(tampil)}
        {!bunda && k.target.map((t) => {
          const i = infoTarget(t, k), ini = diLomba && t.slug === aktif;
          return (
            <Link key={t.slug} href="/ringkasan" title={i.nama} aria-current={ini ? "true" : undefined} onClick={() => { k.ubah({ aktif: t.slug }); onPilih?.(); }}
              className={`${baris} py-1.5 !gap-2.5 !px-2 ${ini ? "text-primary" : "hover:bg-bg"}`}>
              <LogoLomba lomba={i.lomba} className="size-9 rounded-lg" tanpaLogo={`text-ink ${i.lomba.warna}`} />
              <span className={`flex-1 leading-tight ${ini ? "font-bold" : "font-medium"}`}>{i.nama}</span>
            </Link>
          );
        })}
        {!bunda && k.target.length < BATAS_TARGET && <Link href="/jelajah" title="Tambah lomba" className={`${baris} font-semibold text-primary hover:bg-bg`}><Plus aria-hidden size={20} />Tambah lomba</Link>}
        <p className={judul}>Umum</p>
        {(bunda ? umum.slice(-1) : umum).map(tampil)}
      </nav>
      <TombolKilau href="/paket" className="saat-lebar mt-4 w-full shrink-0 !min-h-11">Buka Premium</TombolKilau>
      <div className="mt-3 flex items-center gap-2.5 text-sm">
        <Link href="/pengaturan" aria-label={`Akun ${bunda ? `Bunda ${k.namaAnak}` : k.nama}`} title="Akun" className="flex min-w-0 flex-1 items-center gap-2.5 rounded-xl">
          {bunda ? <img src="/assets/anak-anak.webp" alt="" className="size-10 shrink-0" /> : <FotoSiswa />}
          <span className="saat-lebar min-w-0 flex-1 font-bold leading-snug"><span className="block truncate">{bunda ? `Bunda ${k.namaAnak}` : k.nama}</span><span className="block font-normal text-muted">{siswa.paket}</span></span>
        </Link>
        <Link href="/" className="saat-lebar flex min-h-11 items-center px-1 font-semibold text-primary hover:underline">Keluar</Link>
      </div>
    </>
  );
}
