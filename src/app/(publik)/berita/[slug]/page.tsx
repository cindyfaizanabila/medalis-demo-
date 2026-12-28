import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Medalis } from "@/components/ui/Medalis";
import { AjakanPaket } from "@/components/publik/AjakanPaket";
import { Bagikan } from "@/components/publik/Bagikan";
import { BarisArtikel } from "@/components/publik/KartuArtikel";
import { Remah } from "@/components/ui/Remah";
import { semuaArtikel, sorotan, terkait } from "@/data/artikel";
import { gerak } from "@/lib/gerak";

type Props = { params: Promise<{ slug: string }> };
const cari = async (p: Props["params"]) => { const { slug } = await p; return semuaArtikel.find((a) => a.slug === slug); };
export const dynamicParams = false;
export const generateStaticParams = () => semuaArtikel.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => ({ title: `${(await cari(params))?.judul} | Medalis` });

export default async function Artikel({ params }: Props) {
  const a = await cari(params);
  if (!a) notFound();
  const lengkap = a.slug === sorotan[0].slug;

  return (
    <>
      <div className="mx-auto max-w-[1152px] px-4">
        <Remah jalur={[["Beranda", "/"], ["Berita", "/berita"], [a.kategori]]} />
        <div className="mt-9 grid gap-12 lg:grid-cols-[760px_1fr]">
          <article>
            <div {...gerak({ y: 40 })}>
              <span className="tag font-semibold">{a.kategori}</span>
              <h1 className="mt-3 text-[30px] font-bold leading-[1.45] lg:text-[36px]">{a.judul}</h1>
              <p className="mt-3 text-sm text-muted">Tim <Medalis />, Contoh{a.tanggal && `, ${a.tanggal}`}</p>
            </div>
            <img src={`/assets/${lengkap ? "baca-utama.jpg" : a.gambar}`} alt="" className="mt-4 aspect-[19/10] w-full rounded-2xl object-cover" {...gerak({ y: 60, s: 0.96, tunda: 150, lama: 900 })} />
            <div className="mt-6 space-y-4 leading-relaxed" {...gerak({ y: 30, tunda: 350 })}>
              {lengkap ? (
                <>
                  <h2 className="text-[22px] font-semibold">Apa yang perlu dipersiapkan?</h2>
                  <p>Persiapan OSN Matematika 2027 sudah dibuka untuk siswa SMP dan SMA. Pendaftaran tahap awal berlangsung sampai akhir bulan, dan siswa bisa mulai mengerjakan latihan soal sejak sekarang.</p>
                  <p>Materi yang diuji meliputi aljabar, geometri, dan logika. Setiap modul dilengkapi pembahasan langkah demi langkah agar kamu memahami cara berpikir di balik setiap jawaban.</p>
                  <ul className="list-disc space-y-1 pl-5">
                    <li>Kerjakan tryout format lomba secara rutin</li><li>Tinjau kembali soal yang salah</li><li>Catat rumus penting di satu buku khusus</li>
                  </ul>
                </>
              ) : (
                <>
                  {a.ringkas && <p>{a.ringkas}</p>}
                  <p className="rounded-xl bg-navy-soft p-4 text-sm text-muted">Isi artikel ini belum ditulis.</p>
                </>
              )}
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-end gap-1 border-t border-line pt-3">
              <p className="mr-1 text-sm font-semibold">Bagikan artikel ini:</p>
              <Bagikan judul={a.judul} pilihan={["WhatsApp", "Facebook", "X", "LinkedIn"]} />
            </div>
          </article>
          <aside {...gerak({ x: 80, tunda: 200 })}>
            <h2 className="text-lg font-semibold">Bagikan</h2>
            <div className="mt-3 flex flex-wrap gap-2"><Bagikan berteks judul={a.judul} pilihan={["WhatsApp", "X", "Facebook"]} /></div>
            <h2 className="mt-6 text-lg font-semibold">Artikel terkait</h2>
            <ul className="mt-5 space-y-6">{terkait.filter((x) => x.slug !== a.slug).map((x) => <li key={x.slug}><BarisArtikel a={x} kategori /></li>)}</ul>
          </aside>
        </div>
      </div>
      <div className="pb-16"><AjakanPaket umum /></div>
    </>
  );
}
