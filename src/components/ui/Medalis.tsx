import { Fragment } from "react";

/** Nama Medalis dengan gradien emas ke navy (di latar gelap: emas ke putih). */
export const Medalis = ({ className = "" }: { className?: string }) => <span className={`tulisan-medalis ${className}`}>Medalis</span>;

/** Teks dari data: setiap kata "Medalis" di dalamnya ikut bergradien. */
export const TeksMedalis = ({ teks }: { teks: string }) =>
  teks.split("Medalis").map((bagian, i) => <Fragment key={i}>{i > 0 && <Medalis />}{bagian}</Fragment>);
