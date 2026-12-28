"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

/** Sepasang tombol panah untuk menggeser deret kartu. */
export function TombolGeser({ target }: { target: string }) {
  const geser = (arah: number) => {
    const el = document.getElementById(target);
    if (!el) return;
    // Deret yang berputar (DeretOtomatis): dari awal, mundur lewat salinannya.
    if (arah < 0 && el.scrollLeft < 2 && el.dataset.ulang) el.scrollTo({ left: Number(el.dataset.ulang), behavior: "instant" });
    el.scrollBy({ left: arah * el.clientWidth * 0.8, behavior: "smooth" });
  };
  return (
    <div className="flex gap-3.5">
      <button type="button" aria-label="Geser ke kiri" onClick={() => geser(-1)}
        className="tombol-bulat grid size-9 place-items-center rounded-full border border-primary text-primary"><ChevronLeft size={18} /></button>
      <button type="button" aria-label="Geser ke kanan" onClick={() => geser(1)}
        className="tombol-bulat grid size-9 place-items-center rounded-full border border-primary bg-primary text-on-dark"><ChevronRight size={18} /></button>
    </div>
  );
}
