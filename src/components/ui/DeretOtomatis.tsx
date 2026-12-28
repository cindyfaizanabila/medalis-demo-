"use client";

import { useEffect, useRef } from "react";

const JEDA = 2800;

/** Deret kartu yang bergeser sendiri ke kiri, satu kartu tiap JEDA, selama terlihat di layar.
    `tunggu` adalah jeda dari saat deretnya terlihat sampai geseran pertama.
    `salinan` adalah isi yang sama, dipasang di belakang supaya putarannya tidak terputus.
    Berhenti saat disentuh kursor, dipakai dengan jari atau keyboard, dan saat ada dialog terbuka. */
export function DeretOtomatis({ id, className, tunggu = JEDA, children, salinan }: { id: string; className: string; tunggu?: number; children: React.ReactNode; salinan: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = ref.current;
    if (!ul) return;
    const kartu = [...ul.children] as HTMLElement[];
    const jumlah = kartu.length / 2;
    kartu.slice(jumlah).forEach((k) => k.querySelectorAll("a").forEach((a) => { a.tabIndex = -1; }));

    const jarak = (i: number) => kartu[i].offsetLeft - kartu[0].offsetLeft;
    const rapikan = () => {
      ul.dataset.ulang = String(jarak(jumlah));
      if (ul.scrollLeft >= jarak(jumlah) - 1) ul.scrollTo({ left: ul.scrollLeft - jarak(jumlah), behavior: "instant" });
    };
    rapikan();
    ul.addEventListener("scrollend", rapikan);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => ul.removeEventListener("scrollend", rapikan);

    let kursor = false, sentuh = 0, waktu: ReturnType<typeof setTimeout>;
    const masuk = (e: PointerEvent) => { if (e.pointerType === "mouse") kursor = true; };
    const keluar = () => { kursor = false; };
    const jari = () => { sentuh = Date.now(); };
    ul.addEventListener("pointerenter", masuk);
    ul.addEventListener("pointerleave", keluar);
    ul.addEventListener("touchstart", jari, { passive: true });
    ul.addEventListener("touchmove", jari, { passive: true });

    const geser = () => {
      waktu = setTimeout(geser, JEDA);
      if (document.querySelector("dialog[open]") || kursor || Date.now() - sentuh < 5000 || ul.querySelector(":focus-visible")) return;
      rapikan();
      ul.scrollBy({ left: jarak(1), behavior: "smooth" });
    };
    const pengamat = new IntersectionObserver(([d]) => {
      clearTimeout(waktu);
      if (d.isIntersecting) waktu = setTimeout(geser, tunggu);
    }, { threshold: 0.3 });
    pengamat.observe(ul);

    return () => {
      pengamat.disconnect();
      clearTimeout(waktu);
      ul.removeEventListener("scrollend", rapikan);
      ul.removeEventListener("pointerenter", masuk);
      ul.removeEventListener("pointerleave", keluar);
      ul.removeEventListener("touchstart", jari);
      ul.removeEventListener("touchmove", jari);
    };
  }, [tunggu]);

  return <ul id={id} ref={ref} className={`tanpa-gulungan flex snap-x overflow-x-auto ${className}`}>{children}{salinan}</ul>;
}
