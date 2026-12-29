import { LogoLomba } from "@/components/ui/LogoLomba";
import { Calendar, FileCheck, Users } from "lucide-react";
import Link from "next/link";
import { teksKelas, type Lomba } from "@/data/daftar-lomba";

/** Nama panjang dipenggal setelah kata pertama dan sebelum singkatannya: "Olimpiade / Sains Nasional / (OSN)". Nama dua kata tetap sebaris. */
const barisNama = (nama: string) => {
  const [awal, ...sisa] = nama.split(" ");
  return sisa.length < 2 ? [nama] : [awal, ...sisa.join(" ").split(/ (?=\()/)];
};

export function KartuLomba({ lomba: l, href, tombol, target }: { lomba: Lomba; href: string; tombol: string; target?: boolean }) {
  const siswa = target !== undefined;
  return (
    <article className="kartu naik relative flex h-full flex-col shadow-angkat">
      <div className={`relative h-[220px] overflow-hidden [container-type:inline-size] rounded-t-[15px] p-4 ${l.warna}`}>
        <span aria-hidden className="absolute -right-2 -top-12 size-[150px] rounded-full [background:rgba(255,255,255,.25)]" />
        <span aria-hidden className="absolute left-1/2 top-[100px] size-[22px] rounded-full [background:rgba(255,255,255,.35)]" />
        <img src={`/assets/${l.foto}.png`} alt="" width={122} height={162} className="absolute right-3 top-12" />
        <img src="/assets/lengkung-kartu.svg" alt="" className="absolute inset-x-0 -bottom-px h-6 w-full" />
        <div className="relative flex items-center gap-2">
          <LogoLomba lomba={l} className="size-9 rounded-xl" tanpaLogo="bg-navy-soft text-primary" />
          <span className="rounded-full bg-primary px-2.5 py-1 text-kecil font-medium text-on-dark">{l.tingkat}</span>
          {target && <span className="rounded-full bg-surface px-2.5 py-1 text-kecil font-bold text-primary">Targetmu</span>}
        </div>
        <h3 className="relative mt-2.5 w-[62%] text-[clamp(18px,6.4cqw,23px)] font-bold leading-[1.2]">{barisNama(l.nama).map((b) => <span key={b} className="block [text-wrap:balance]">{b} </span>)}</h3>
        <p className="relative mt-1.5 w-[58%] text-kecil">{l.penyelenggara}</p>
      </div>
      {l.medali && !siswa && <img src={`/assets/${l.medali}.svg`} alt="" className="absolute right-3 -top-8 w-[84px]" />}
      <div className="flex flex-1 flex-col gap-3 p-4 pt-3">
        <ul aria-label="Bidang" className="flex flex-wrap gap-1.5">
          {l.bidang.map((b) => <li key={b} className="rounded-full bg-navy-soft px-2.5 py-1 text-kecil font-medium text-primary">{b}</li>)}
        </ul>
        <ul className="flex-1 space-y-1.5 text-kecil">
          <li className="flex gap-2"><Users aria-hidden size={16} className="mt-0.5 shrink-0 text-primary" />Untuk {teksKelas(l)}</li>
          <li className={`flex gap-2 ${l.selesai ? "text-muted" : ""}`}><Calendar aria-hidden size={16} className="mt-0.5 shrink-0 text-primary" />{l.status}</li>
          {l.isi && <li className="flex gap-2"><FileCheck aria-hidden size={16} className="mt-0.5 shrink-0 text-primary" />{l.isi}</li>}
        </ul>
        <Link href={href} aria-label={`${tombol} ${l.edisi}`} className={`tombol tombol-warna w-full ${l.warna}`}>{tombol}</Link>
      </div>
    </article>
  );
}
