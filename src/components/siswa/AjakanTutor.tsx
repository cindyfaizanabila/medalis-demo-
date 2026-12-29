"use client";

import { Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { BurungApi, suruhBurung } from "@/components/ui/BurungApi";
import { Olimpix } from "@/components/ui/Olimpix";
import { gerak } from "@/lib/gerak";

/** Burung api di samping streak: pintu ke Tutor Olimpix. Burungnya terbang saat kartunya disentuh kursor. */
export function AjakanTutor() {
  const burung = useRef<HTMLIFrameElement>(null);
  return (
    <div onPointerEnter={() => suruhBurung(burung.current, "terbang")} className="latar-olimpix relative flex min-h-[62px] items-center rounded-2xl py-2.5 pl-[94px] pr-4 shadow-angkat transition-[filter] duration-200 hover:brightness-[1.04] max-sm:mt-5 max-sm:w-full" {...gerak({ y: 12, tunda: 30, lama: 400 })}>
      <BurungApi rendah ref={burung} className="bottom-0 left-0 h-[115px] w-[92px]" />
      <Link href="/tutor-olimpix" className="leading-tight after:absolute after:inset-0 after:rounded-2xl">
        <strong className="flex items-center gap-1.5 whitespace-nowrap text-[18px]"><Olimpix /><Sparkles aria-hidden size={15} /></strong>
        <span className="text-kecil font-medium">Bingung? Tanya aku</span>
      </Link>
    </div>
  );
}
