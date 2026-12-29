import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Remah } from "@/components/ui/Remah";
import { Segera } from "@/components/ui/Segera";
import { LanjutModul } from "@/components/siswa/LanjutModul";
import { ModulTopik } from "@/components/siswa/ModulTopik";
import { semuaModul } from "@/data/materi";
import { gerak } from "@/lib/gerak";

type Props = { params: Promise<{ modul: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => semuaModul.map(({ slug }) => ({ modul: slug }));
const cari = async (p: Props["params"]) => { const { modul } = await p; return semuaModul.find((m) => m.slug === modul); };
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `${(await cari(params))?.judul} | Medalis` });

export default async function Modul({ params }: Props) {
  const m = await cari(params);
  if (!m) notFound();
  const urut = m.topik.modul;
  const [lalu, lanjut] = [urut[m.nomor - 2], urut[m.nomor]];
  const berisi = m.slug === "prinsip-pencacahan"; // Hanya modul ini yang isinya ada di desain.

  return (
    <>
      <div {...gerak({ y: 20, lama: 450 })}>
        <Remah jalur={[["OSN Matematika", "/ringkasan"], ["Materi", "/materi"], [m.topik.nama]]} />
        <h1 className="mt-2 text-xl font-bold leading-tight">{m.judul}</h1>
        <p className="mt-1.5 text-kecil text-muted">Modul {m.nomor} dari {m.topik.total}</p>
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[1fr_300px]">
        <article className="kartu relative overflow-hidden p-5 shadow-angkat sm:p-8" {...gerak({ y: 24, tunda: 60, lama: 500 })}>
          <p aria-hidden className="pointer-events-none absolute inset-0 grid -rotate-[20deg] select-none place-items-center text-4xl font-semibold opacity-[.06]">Raka, medalisapp.com</p>
          <div className="relative max-w-[620px] space-y-5 leading-relaxed">
            {berisi ? (
              <>
                <h2 className="text-lg font-semibold">Aturan perkalian</h2>
                <p>Kalau kegiatan pertama bisa dilakukan dengan m cara dan kegiatan kedua dengan n cara, keduanya bisa dilakukan berurutan dengan m × n cara.</p>
                <p className="rounded-xl bg-navy-soft p-4">Contoh. Raka punya 3 kemeja dan 4 celana. Banyak pasangan yang bisa ia pakai adalah 3 × 4 = 12.</p>
                <img src="/assets/modul-diagram.svg" alt="Tiga kemeja di kiri, masing-masing terhubung ke empat celana di kanan. Seluruhnya ada 12 garis." className="w-full" />
                <h2 className="text-lg font-semibold">Kapan dipakai</h2>
                <p>Saat pilihan pertama tidak mengubah banyaknya pilihan kedua. Kalau berubah, hitung ulang banyaknya pilihan di tiap langkah.</p>
              </>
            ) : <p className="rounded-xl bg-navy-soft p-4 text-muted">Isi modul ini belum ditulis.</p>}
          </div>
          <div className="relative mt-10 flex flex-wrap items-center justify-between gap-3">
            {lalu ? <Link href={`/materi/${lalu.slug}`} className="tombol-sekunder">Sebelumnya</Link> : <button type="button" disabled className="tombol-sekunder">Sebelumnya</button>}
            <p className="order-first w-full text-center text-kecil text-muted empty:hidden sm:order-none sm:w-auto">{berisi ? "Halaman 3 dari 18" : ""}</p>
            <LanjutModul slug={m.slug} lanjut={lanjut?.slug} />
          </div>
        </article>
        <aside className="space-y-4 xl:sticky xl:top-[72px]" {...gerak({ x: 30, tunda: 130, lama: 500 })}>
          <section className="kartu p-5 shadow-angkat">
            <h2 className="mb-3 text-base font-semibold">Modul di topik ini</h2>
            <ModulTopik topik={m.topik.slug} aktif={m.slug} />
          </section>
          <section className="kartu p-5 shadow-angkat">
            <h2 className="text-base font-semibold">Sudah paham?</h2>
            <p className="mt-2 text-kecil text-muted">Cek dengan 10 soal. Nilai dan pembahasan langsung keluar.</p>
            {m.topik.latihanAda
              ? <Link href={`/latihan/${m.topik.slug}`} className="tombol-utama mt-4 w-full">Latihan Topik Ini</Link>
              : <Segera pesan="Soal latihan topik ini belum diisi." className="tombol-utama mt-4 w-full">Latihan Topik Ini</Segera>}
            <Link href={`/tutor?tanya=${encodeURIComponent(`Bantu aku memahami ${m.judul}`)}`} className="mt-2 flex min-h-11 w-full items-center justify-center text-kecil font-semibold text-primary hover:underline">Tanya Tutor Olimpix</Link>
          </section>
        </aside>
      </div>
    </>
  );
}
