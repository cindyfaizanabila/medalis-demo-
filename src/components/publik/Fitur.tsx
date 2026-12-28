import { gerak } from "@/lib/gerak";

const kartu = "relative rounded-2xl border border-line bg-surface shadow-angkat p-6 pt-5 text-center lg:px-9";

function Isi({ ikon, judul, teks, tunda = 0 }: { ikon: string; judul: string; teks: string; tunda?: number }) {
  return (
    <>
      <img src={`/assets/${ikon}.svg`} alt="" width={57} height={57} className="mx-auto" {...gerak({ s: 2.1, y: 34, tunda: 120 + tunda, lama: 1000, pegas: true })} />
      <h3 className="mt-2.5 text-left font-semibold">{judul}</h3>
      <p className="mt-2.5 text-left text-kecil leading-[23px] text-muted">{teks}</p>
    </>
  );
}

const Tab = ({ sisi }: { sisi: "kiri" | "kanan" }) => (
  <img src={`/assets/tab-${sisi}.svg`} alt="" className={`absolute -top-5 w-[100px] ${sisi === "kiri" ? "-left-px" : "-right-px"}`} />
);

export function Fitur() {
  return (
    <section className="relative mt-4 py-20">
      <img src="/assets/fitur-pita.svg" alt="" className="absolute inset-0 size-full" />
      <img src="/assets/fitur-kilau.svg" alt="" className="absolute left-[54%] top-12 hidden w-[46%] lg:block" />
      <div className="relative mx-auto max-w-[1028px] px-4">
        <div data-adegan>
        <h2 className="text-[28px] font-bold" {...gerak({ y: 44 })}>Mengapa harus <span className="text-primary">Medalis</span>?</h2>
        <p className="mt-2.5" {...gerak({ y: 34, tunda: 130 })}>Semua yang kamu butuhkan untuk menang lomba tersedia disini!</p>
        </div>
        <div className="mt-14 grid items-start gap-x-3.5 gap-y-9 lg:grid-cols-3">
          <div data-adegan className="lg:col-span-2"><div className={`${kartu} rounded-tl-none`} {...gerak({ y: 90, lama: 800 })}>
            <Tab sisi="kiri" />
            <Isi ikon="pintas-ai" judul="Tutor Olimpix" teks="AI yang menuntun kamu dengan pertanyaan. Tutor tidak memberi jawaban." />
            <div className="mt-3 space-y-2 rounded-xl bg-navy-soft p-3.5 text-left text-sm">
              <span className="tag">Contoh</span>
              <p className="max-w-[380px] origin-left rounded-xl bg-surface p-2.5" {...gerak({ s: 0.4, tunda: 620, pegas: true })}>Soal nomor 4 aku belum paham. Mulai dari mana?</p>
              <p className="max-w-[505px] origin-left rounded-xl bg-primary p-2.5 text-on-dark" {...gerak({ s: 0.4, tunda: 1250, pegas: true })}>Apa yang sudah kamu coba? Tulis dulu apa yang diketahui dari soal.</p>
            </div>
          </div></div>
          <div data-adegan><div className={`${kartu} rounded-tr-none`} {...gerak({ y: 90, tunda: 140, lama: 800 })}>
            <Tab sisi="kanan" />
            <Isi ikon="fitur-daftar" judul="Daftar lomba lengkap" teks="Hitung mundur, skor kesiapan, dan langkah berikutnya untuk setiap lomba." tunda={140} />
          </div></div>
          <div data-adegan><div className={`${kartu} rounded-tl-none`} {...gerak({ y: 90, tunda: 0, lama: 800 })}>
            <Tab sisi="kiri" />
            <Isi ikon="pintas-tryout" judul="Tryout & past papers" teks="Latihan dengan soal, waktu, dan aturan skor lomba asli, termasuk soal tahun-tahun sebelumnya." />
          </div></div>
          <div data-adegan><div className={kartu} {...gerak({ y: 90, tunda: 130, lama: 800 })}>
            <Isi ikon="pintas-materi" judul="Modul ber-watermark" teks="Setiap halaman modul memuat nama dan email kamu." tunda={130} />
          </div></div>
          <div data-adegan><div className={`${kartu} rounded-tr-none`} {...gerak({ y: 90, tunda: 260, lama: 800 })}>
            <Tab sisi="kanan" />
            <Isi ikon="pintas-laporan" judul="Laporan untuk orang tua" teks="Ringkasan latihan mingguan yang bisa dibagikan ke orang tua." tunda={260} />
            <p className="mt-3 text-left"><span className="rounded-full bg-gradient-to-r from-gold to-biru px-3 py-1 text-kecil font-bold text-surface">Premium</span></p>
          </div></div>
        </div>
      </div>
    </section>
  );
}
