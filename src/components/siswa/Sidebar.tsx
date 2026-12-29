"use client";

import { Menu as IkonMenu, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Medalis } from "@/components/ui/Medalis";
import { useKeadaan } from "@/lib/keadaan";
import { Menu } from "./Menu";

const Logo = () => <Link href="/dashboard" className="flex min-h-11 items-center gap-2 px-2 text-xl font-bold"><img src="/assets/logo.svg" alt="" width={34} height={34} /><Medalis className="berkilau" /></Link>;

export function Sidebar() {
  const [buka, setBuka] = useState(false);
  const { ciut, ubah } = useKeadaan();
  const lokasi = usePathname();
  useEffect(() => setBuka(false), [lokasi]);
  return (
    <>
      <aside className="sidebar fixed inset-y-0 left-0 hidden w-[--sisi] flex-col overflow-y-auto overflow-x-hidden border-r border-line bg-surface px-3 pb-4 pt-1.5 [scrollbar-width:thin] lg:flex">
        <div className="kepala-sidebar flex items-center justify-between">
          <Logo />
          <button type="button" aria-expanded={!ciut} aria-label={ciut ? "Buka sidebar" : "Tutup sidebar"} title={ciut ? "Buka sidebar" : "Tutup sidebar"} onClick={() => ubah({ ciut: !ciut })} className="grid size-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-navy-soft hover:text-primary">{ciut ? <PanelLeftOpen aria-hidden size={20} /> : <PanelLeftClose aria-hidden size={20} />}</button>
        </div>
        <Menu />
      </aside>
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
