"use client";

import { Menu as IkonMenu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { Menu } from "./Menu";

const Logo = () => <Link href="/dashboard" className="flex min-h-11 items-center gap-2 px-2 text-lg font-bold"><img src="/assets/logo.svg" alt="" width={30} height={30} /><Medalis /></Link>;

export function Sidebar() {
  const [buka, setBuka] = useState(false);
  const lokasi = usePathname();
  useEffect(() => setBuka(false), [lokasi]);
  return (
    <>
      <aside className="fixed inset-y-0 left-0 hidden w-[232px] flex-col overflow-y-auto border-r border-line bg-surface px-3 pb-4 pt-1.5 [scrollbar-width:thin] lg:flex"><Logo /><Menu /></aside>
      {/* Layar kecil: menu yang sama, dibuka dari bar atas. */}
      <header className="sticky top-0 z-30 border-b border-line bg-surface px-4 lg:hidden">
        <div className="flex h-16 items-center justify-between">
          <Logo />
          <button type="button" aria-expanded={buka} aria-label={buka ? "Tutup menu" : "Buka menu"} onClick={() => setBuka(!buka)} className="grid size-12 place-items-center">{buka ? <X /> : <IkonMenu />}</button>
        </div>
        {buka && <div className="flex max-h-[calc(100dvh-64px)] flex-col overflow-y-auto pb-5"><Menu onPilih={() => setBuka(false)} /></div>}
      </header>
    </>
  );
}
