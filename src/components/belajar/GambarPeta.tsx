import type { Peta } from "@/data/anak";

// Peta lomba anak: gambar tegak untuk HP dan tablet berdiri, gambar lebar untuk layar mendatar.
export const berkasPeta: Record<Peta, { tegak: string; lebar: string }> = {
  pulau: { tegak: "/assets/peta-anak-tegak.webp", lebar: "/assets/peta-anak-lebar.webp" },
  salju: { tegak: "/assets/peta-salju-tegak.webp", lebar: "/assets/peta-salju-lebar.webp" },
};

/** Letak level dalam persen gambar: [x, y] di gambar tegak, lalu [x, y] di gambar lebar. Mengikuti jalan dari bawah ke bukit. */
export const letakLevel: Record<Peta, { tegak: [number, number]; lebar: [number, number] }[]> = {
  pulau: [
    { tegak: [62.5, 78.5], lebar: [58.5, 80.5] },
    { tegak: [56.5, 67], lebar: [53.3, 68] },
    { tegak: [60.5, 55.8], lebar: [55.6, 56] },
    { tegak: [51, 44.5], lebar: [47.8, 45.5] },
    { tegak: [54, 33], lebar: [56.5, 37] },
    { tegak: [70, 21.5], lebar: [62, 21] },
  ],
  salju: [
    { tegak: [53, 81.5], lebar: [57.8, 77] },
    { tegak: [36, 71.5], lebar: [48.8, 70.5] },
    { tegak: [61, 64.5], lebar: [59.5, 60.5] },
    { tegak: [54, 51.5], lebar: [48, 49] },
    { tegak: [58, 39.5], lebar: [54, 36] },
    { tegak: [65.5, 27], lebar: [68.5, 25.5] },
  ],
};

export const GambarPeta = ({ peta }: { peta: Peta }) => (
  <picture>
    <source media="(orientation: landscape)" srcSet={berkasPeta[peta].lebar} />
    <img src={berkasPeta[peta].tegak} alt="" className="absolute inset-0 size-full" />
  </picture>
);
