import { gerak } from "@/lib/gerak";

const fitur = [
  { ikon: "pintas-ai", judul: "Tutor Olimpix", teks: "AI yang menuntun kamu dengan pertanyaan. Tutor tidak memberi jawaban." },
  { ikon: "fitur-daftar", judul: "Daftar lomba lengkap", teks: "Hitung mundur, skor kesiapan, dan langkah berikutnya untuk setiap lomba." },
  { ikon: "pintas-tryout", judul: "Tryout dan past papers", teks: "Latihan dengan soal, waktu, dan aturan skor lomba asli, termasuk soal tahun-tahun sebelumnya." },
  { ikon: "pintas-materi", judul: "Materi lengkap", teks: "Modul runtut dari dasar sampai tingkat lomba, sesuai silabus terkini." },
  { ikon: "pintas-laporan", judul: "Laporan untuk orang tua", teks: "Ringkasan latihan mingguan yang bisa dibagikan ke orang tua.", premium: true },
];

/** Lima fitur berjejer satu baris, tanpa kartu. Di tablet jadi dua baris, di HP jadi daftar ke bawah. */
export function Fitur() {
  return (
    <section className="relative mt-4 overflow-hidden py-20">
      <img src="/assets/fitur-pita.svg" alt="" className="absolute inset-0 size-full" />
      <img src="/assets/fitur-kilau.svg" alt="" className="absolute right-0 top-7 hidden w-[30%] lg:block" />
      <div className="relative mx-auto max-w-[1680px] px-4 lg:px-10 xl:px-14">
        <div data-adegan className="text-center">
          <h2 className="text-[28px] font-bold" {...gerak({ y: 44 })}>Mengapa harus Medalis?</h2>
          <p className="mt-2.5" {...gerak({ y: 34, tunda: 130 })}>Semua yang kamu butuhkan untuk menang lomba tersedia di sini!</p>
        </div>
        <ul data-adegan className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-10 lg:flex-nowrap xl:gap-x-10">
          {fitur.map((f, i) => (
            <li key={f.judul} className="flex w-full items-start gap-5 sm:w-[220px] sm:flex-col sm:items-center sm:gap-4 sm:text-center lg:w-auto lg:flex-1" {...gerak({ y: 60, tunda: i * 110, lama: 800 })}>
              <span className="grid size-[84px] shrink-0 place-items-center rounded-full [background:rgba(255,255,255,.32)]">
                <img src={`/assets/${f.ikon}.svg`} alt="" width={57} height={57} {...gerak({ s: 0.4, r: -14, tunda: 180 + i * 110, lama: 1000, pegas: true })} />
              </span>
              <div className="min-w-0 max-sm:flex-1 max-sm:pt-1.5">
                <h3 className="font-semibold leading-snug [text-wrap:balance] lg:max-xl:min-h-[44px]">{f.judul}</h3>
                <p className="mx-auto mt-2 max-w-[270px] text-[15px] leading-6 max-sm:mx-0 max-sm:max-w-none">{f.teks}</p>
                {f.premium && <p className="mt-3"><span className="rounded-full bg-gradient-to-r from-[#a8740a] to-biru px-3.5 py-1 text-kecil font-bold text-on-dark">Premium</span></p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
