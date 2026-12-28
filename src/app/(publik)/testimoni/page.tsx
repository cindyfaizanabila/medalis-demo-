import type { Metadata } from "next";
import { Medalis } from "@/components/ui/Medalis";
import { AjakanPaket } from "@/components/publik/AjakanPaket";
import { DaftarTestimoni } from "@/components/publik/DaftarTestimoni";
import { TombolWa } from "@/components/publik/TombolWa";
import { Bintang } from "@/components/ui/Bintang";
import { gerak } from "@/lib/gerak";

export const metadata: Metadata = { title: "Testimoni | Medalis" };

export default function Testimoni() {
  return (
    <>
      {/* Latar biru muda menyambung sampai tepi layar, termasuk di belakang navbar. */}
      <section data-hero className="-mt-[104px] overflow-hidden bg-navy-soft pt-[104px]">
        <div className="mx-auto grid max-w-[1152px] items-center gap-10 px-4 pb-16 pt-8 lg:grid-cols-[400px_360px_1fr] lg:gap-12">
          <div {...gerak({ x: -70, lama: 800 })}>
            <h1 className="text-[34px] font-bold leading-[1.45] lg:text-[40px]">Apa Kata Mereka Tentang <Medalis />?</h1>
            <p className="mt-4 text-lg leading-relaxed text-muted">Dari persiapan pertama sampai tryout terakhir, mereka menceritakan apa yang berubah.</p>
          </div>
          <div className="relative mx-auto aspect-[340/506] w-full max-w-[340px]">
            <div className="absolute inset-x-0 bottom-0 top-[13%] origin-bottom rounded-b-2xl rounded-t-[170px] bg-gold" {...gerak({ s: 0.6, tunda: 100, lama: 1000, pegas: true })} />
            <div className="absolute inset-0 [clip-path:inset(-40px_-40px_0_-40px)]">
              <img src="/assets/testimoni-siswa.png" alt="" className="absolute bottom-0 left-1/2 h-full max-w-none -translate-x-1/2" {...gerak({ y: 300, o: 1, tunda: 250, lama: 1000 })} />
            </div>
            <div className="absolute -right-6 top-[19%] rounded-2xl bg-surface px-4 py-3 shadow-angkat lg:-right-20" {...gerak({ s: 0.3, tunda: 850, pegas: true })}>
              <p className="mb-1 text-kecil font-semibold">Dewi Sandri, SMP</p><Bintang ukuran={15} />
            </div>
            <p className="absolute -left-3 bottom-6 w-[258px] rounded-2xl bg-surface p-4 text-sm shadow-angkat lg:-left-12" {...gerak({ s: 0.3, tunda: 1050, pegas: true })}>Latihannya terasa seperti tryout sungguhan. Sekarang saya lebih tenang saat ujian.</p>
          </div>
          <dl className="grid gap-6 lg:pl-8">
            <div className="flex flex-col-reverse" {...gerak({ x: 90, tunda: 400 })}><dt className="max-w-[210px] text-muted">siswa aktif berlatih setiap pekan</dt><dd className="text-[56px] font-bold leading-tight text-primary">100+</dd></div>
            <div className="flex flex-col-reverse lg:items-end lg:text-right" {...gerak({ x: 90, tunda: 520 })}><dt className="max-w-[170px] text-primary">merasa lebih siap menghadapi lomba</dt><dd className="text-[56px] font-bold leading-tight text-gold-text">90%</dd></div>
            <p><span className="tag">Contoh</span></p>
          </dl>
        </div>
      </section>
      <section data-adegan className="mx-auto max-w-[1152px] px-4 pt-16">
        <div className="text-center" {...gerak({ y: 40 })}>
          <h2 className="text-[28px] font-bold lg:text-[32px]">Mereka sudah membuktikannya</h2>
          <p className="mt-3 text-lg text-muted">Cerita dari orang tua dan siswa yang menggunakan <Medalis />. <span className="tag ml-1">Contoh</span></p>
        </div>
        <DaftarTestimoni />
      </section>
      <AjakanPaket umum />
      <section data-adegan className="mx-auto flex max-w-[944px] flex-wrap items-center justify-between gap-8 px-4 pb-24 pt-14">
        <div {...gerak({ x: -60 })}>
          <h2 className="relative inline-block text-[28px] font-bold leading-snug lg:text-[32px]">Punya pertanyaan tentang <Medalis />?
            <img src="/assets/garis-aksen.svg" alt="" width={32} height={25} className="absolute -top-6 right-0 sm:-right-6" {...gerak({ s: 0, r: -40, tunda: 420, pegas: true })} />
          </h2>
          <p className="mt-3 max-w-[570px] text-muted">Konsultasi langsung dengan tim <Medalis /> lewat WhatsApp. Kami bantu jawab pertanyaanmu seputar lomba dan paket belajar.</p>
        </div>
        <TombolWa />
      </section>
    </>
  );
}
