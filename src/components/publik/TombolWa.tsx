import { Segera } from "@/components/ui/Segera";

/** Muncul sebagai lingkaran ikon, lalu melebar ke kanan membuka tulisannya. Mulai saat tombolnya sendiri masuk layar. */
export function TombolWa() {
  return (
    <div data-adegan className="min-h-12 min-w-[210px]">
      <Segera pesan="Nomor WhatsApp belum diisi." className="tombol-wa">
        <span className="wa-ikon"><img src="/assets/ikon-wa.svg" alt="" width={20} height={20} /></span>
        <span className="wa-tulisan"><span>Tanya via WhatsApp</span></span>
      </Segera>
    </div>
  );
}
