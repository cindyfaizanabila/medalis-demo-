import type { CSSProperties } from "react";

type Awal = {
  /** Jarak awal dalam px. */
  x?: number; y?: number;
  /** Skala, putaran (derajat), dan opasitas awal. */
  s?: number; r?: number; o?: number;
  tunda?: number; lama?: number;
  /** Mendarat dengan sedikit pantulan. */
  pegas?: boolean;
};

/** Gerak masuk. Pakai: <li {...gerak({ y: 60, tunda: i * 100 })}>. Untuk menunggu digulir, beri data-adegan pada bungkusnya. */
export function gerak({ x, y, s, r, o, tunda, lama, pegas }: Awal, gaya?: CSSProperties) {
  const v: Record<string, string | number> = {};
  if (x) v["--x"] = `${x}px`;
  if (y) v["--y"] = `${y}px`;
  if (s !== undefined) v["--s"] = s;
  if (r) v["--r"] = `${r}deg`;
  if (o !== undefined) v["--o"] = o;
  if (tunda) v["--tunda"] = `${tunda}ms`;
  if (lama) v["--lama"] = `${lama}ms`;
  if (pegas) v["--mudah"] = "var(--pegas)";
  return { "data-gerak": "", style: { ...v, ...gaya } as CSSProperties };
}
