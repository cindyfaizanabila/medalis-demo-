import type { Gambar, Keping } from "@/data/anak";

const isi: Record<Gambar, React.ReactNode> = {
  apel: <><path d="M32 18C22 10 6 16 8 34C10 50 22 60 32 54C42 60 54 50 56 34C58 16 42 10 32 18Z" fill="#ef4b3f" /><path d="M16 28C17 22 21 20 25 20" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".7" /><path d="M32 18C32 12 34 8 38 5" stroke="#7a4a26" strokeWidth="4" strokeLinecap="round" /><path d="M36 13C42 5 50 6 54 9C50 16 42 18 36 13Z" fill="#6cbf45" /></>,
  ikan: <><path d="M46 32L62 18V46Z" fill="#f08a24" /><path d="M4 32C12 14 38 12 50 32C38 52 12 50 4 32Z" fill="#ffab3d" /><path d="M24 18C30 24 30 40 24 46M34 18C40 26 40 38 34 46" stroke="#fff" strokeWidth="4" /><circle cx="15" cy="28" r="4" fill="#23324f" /></>,
  bunga: <>{[0, 60, 120, 180, 240, 300].map((r) => <circle key={r} cx="32" cy="15" r="11" fill="#ff86ae" transform={`rotate(${r} 32 32)`} />)}<circle cx="32" cy="32" r="10" fill="#ffd84d" /></>,
  balon: <><path d="M32 46C28 52 36 56 32 63" stroke="#7d8894" strokeWidth="2.5" /><path d="M32 3C16 3 10 15 12 26C14 37 24 45 32 46C40 45 50 37 52 26C54 15 48 3 32 3Z" fill="#8b6cf0" /><path d="M28 50L32 44L36 50Z" fill="#6f50d8" /><ellipse cx="23" cy="17" rx="4" ry="7" fill="#fff" opacity=".6" transform="rotate(25 23 17)" /></>,
  bintang: <path d="M32 5L40 23L60 25L45 38L49 58L32 48L15 58L19 38L4 25L24 23Z" fill="#ffc62e" stroke="#e79b10" strokeWidth="3" strokeLinejoin="round" />,
  lingkaran: <><circle cx="32" cy="32" r="27" fill="#3f8fd6" /><path d="M16 26C18 19 23 15 29 14" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" /></>,
  segitiga: <><path d="M32 7L60 55H4Z" fill="#f0634f" stroke="#f0634f" strokeWidth="6" strokeLinejoin="round" /><path d="M30 18L18 39" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" /></>,
  persegi: <><rect x="6" y="6" width="52" height="52" rx="7" fill="#6cbf45" /><path d="M15 30V20C15 17 17 15 20 15H30" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" /></>,
};
export const teksKeping = (k: Keping) => (k.angka !== undefined ? `${k.angka}` : k.n ? `${k.n} ${k.gambar}` : k.gambar!);

/** Isi satu kotak soal atau pilihan. Tulisan untuk pembaca layar dibuat pemanggil. */
export function IsiKeping({ k }: { k: Keping }) {
  if (k.angka !== undefined) return <strong className="text-[clamp(34px,9vw,64px)] leading-none">{k.angka}</strong>;
  const n = k.n ?? 1;
  const lebar = n === 1 ? "w-[70%]" : n <= 4 ? "w-[38%]" : n <= 6 ? "w-[28%]" : "w-[21%]";
  return <span className="flex w-full flex-wrap items-center justify-center gap-[4%]">{Array.from({ length: n }, (_, i) => <svg key={i} aria-hidden viewBox="0 0 64 64" fill="none" className={lebar}>{isi[k.gambar!]}</svg>)}</span>;
}
