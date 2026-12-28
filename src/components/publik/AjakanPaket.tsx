import Link from "next/link";
import { Medalis } from "@/components/ui/Medalis";
import { TombolKilau } from "@/components/ui/TombolKilau";
import { gerak } from "@/lib/gerak";

/** Panel ajakan. `umum` dipakai di halaman selain Landing. */
export function AjakanPaket({ umum = false }: { umum?: boolean }) {
  return (
    <section data-adegan id="ajakan" className={`mx-auto px-4 pb-8 pt-16 lg:pt-[106px] ${umum ? "max-w-[1217px]" : "max-w-[1085px]"}`}>
      <div className="di-gelap relative rounded-[27px] bg-gradient-to-br from-dark via-primary to-biru p-7 text-on-dark shadow-angkat lg:min-h-[338px] lg:px-12 lg:pt-14"
        {...gerak({ y: 80, s: 0.9, lama: 850 })}>
        <div className="relative z-10 lg:w-[516px]">
          <h2 className="text-[28px] font-bold leading-[1.25]" {...gerak({ x: -50, tunda: 260 })}>
            {umum ? <>Belajar dengan menyenangkan bersama <Medalis /></> : <>Mulai gratis, lanjut <span className="text-gold">Premium</span> kapan saja</>}
          </h2>
          <p className="mt-3 text-sm leading-6 text-on-dark-muted" {...gerak({ y: 26, tunda: 460 })}>Paket Free cukup untuk mencoba alurnya. Premium membuka semua modul, paket tryout format lomba, kuota Tutor lebih besar, dan laporan mingguan untuk orang tua.</p>
          <div className="mt-6 flex flex-wrap gap-3.5" {...gerak({ y: 26, tunda: 580 })}>
            <TombolKilau href="/masuk?baru">Daftar sekarang</TombolKilau>
            <Link href="/paket" className="tombol tombol-isi border-on-dark text-on-dark [--isi:var(--on-dark)] [--tulis:var(--primary)]">Bandingkan Paket Belajar</Link>
          </div>
        </div>
        {/* Dipotong di tepi bawah panel, jadi siswa terlihat naik dari baliknya. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden [clip-path:inset(-200px_0_0_0)] lg:block">
          <img src="/assets/juara-foto.png" alt="" className="absolute bottom-0 right-8 w-[377px]" {...gerak({ y: 380, o: 1, tunda: 220, lama: 1000 })} />
        </div>
      </div>
    </section>
  );
}
