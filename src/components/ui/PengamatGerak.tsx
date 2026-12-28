"use client";

import { useEffect } from "react";

/** Menandai [data-adegan] yang sudah masuk layar, supaya gerak di dalamnya mulai. Dipasang sekali di layout utama. */
export function PengamatGerak() {
  useEffect(() => {
    // Batas atas dibuat sangat jauh: bagian yang sudah terlewati dianggap tampil.
    const pengamat = new IntersectionObserver((daftar) => daftar.forEach((d) => {
      if (!d.isIntersecting) return;
      d.target.setAttribute("data-tampil", "");
      pengamat.unobserve(d.target);
    }), { rootMargin: "100000px 0px -12% 0px" });
    const cari = () => document.querySelectorAll("[data-adegan]:not([data-tampil])").forEach((e) => pengamat.observe(e));
    cari();
    const perubahan = new MutationObserver(cari);
    perubahan.observe(document.body, { childList: true, subtree: true });
    return () => { pengamat.disconnect(); perubahan.disconnect(); };
  }, []);
  return null;
}
