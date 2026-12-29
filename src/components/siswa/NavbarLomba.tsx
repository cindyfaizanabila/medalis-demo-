"use client";

import { IkonTutor } from "@/components/ui/BurungApi";
import { Olimpix } from "@/components/ui/Olimpix";
import { LogoLomba } from "@/components/ui/LogoLomba";
import { BookOpen, Calendar, ClipboardList, FileText, Target } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useKeadaan } from "@/lib/keadaan";
import { halamanLomba, targetAktif } from "@/lib/target";

const menu = [["Ringkasan", Target, "/ringkasan"], ["Materi", BookOpen, "/materi"], ["Tryout", ClipboardList, "/tryout"], ["Past Papers", FileText, "/past-papers"], ["Info dan Jadwal", Calendar, "/info-jadwal"], ["Tutor Olimpix", null, "/tutor"]] as const;

/** Rincian satu lomba. Lombanya sendiri dipilih di sidebar. */
export function NavbarLomba() {
  const lokasi = usePathname();
  const k = useKeadaan();
  const { siap, target, ubah } = k;
  const deret = useRef<HTMLUListElement>(null);
  const aktif = targetAktif(k);

  // Contoh modul dan hasil tryout hanya milik OSN Matematika, jadi lomba aktifnya ikut berpindah.
  const milikOsn = /^\/(hasil|materi)\/./.test(lokasi);
  const punyaOsn = target.some((t) => t.slug === "osn" && t.bidang === "Matematika");
  const pindah = siap && milikOsn && punyaOsn && !aktif?.materiAda;
  useEffect(() => { if (pindah) ubah({ aktif: "osn" }); }, [pindah, ubah]);

  // Layar kecil: deretnya digeser sampai menu yang aktif terlihat.
  useEffect(() => {
    const d = deret.current, a = d?.querySelector<HTMLElement>("[aria-current]");
    if (d && a) d.scrollLeft = a.offsetLeft - (d.clientWidth - a.offsetWidth) / 2;
  }, [lokasi, siap]);

  if (!halamanLomba(lokasi) || !aktif || (milikOsn && !aktif.materiAda)) return null;
  const cocok = (href: string) => lokasi === href || lokasi.startsWith(`${href}/`) || (href === "/tryout" && lokasi.startsWith("/hasil"));
  return (
    <nav aria-label={`Menu ${aktif.nama}`} className="lomba-siswa sticky top-[65px] z-20 border-b border-line bg-surface lg:top-0 lg:px-6">
      <div className="flex items-center mx-auto max-w-[1160px] gap-5 lg:h-[60px]">
        <p className="hidden items-center gap-2.5 whitespace-nowrap text-lg font-bold xl:flex">
          <LogoLomba lomba={aktif.lomba} className="size-9 rounded-xl" tanpaLogo={aktif.lomba.warna} />{aktif.nama}
        </p>
        <ul ref={deret} className="tanpa-gulungan relative flex min-w-0 gap-6 overflow-x-auto px-4 lg:px-0 xl:ml-auto xl:gap-[22px]">
          {menu.map(([nama, Ikon, href]) => (
            <li key={href}>
              <Link href={href} aria-current={cocok(href) ? "page" : undefined}
                className={`tautan-nav !flex min-h-12 items-center gap-2 whitespace-nowrap text-sm font-medium ${cocok(href) ? "text-gold-text" : ""}`}>
                {Ikon ? <Ikon aria-hidden size={17} className="xl:max-[1439px]:hidden" /> : <IkonTutor className="-my-1 size-7" />}{Ikon ? nama : <Olimpix />}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
