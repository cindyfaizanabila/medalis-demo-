import type { Metadata } from "next";
import Link from "next/link";
import { Medalis } from "@/components/ui/Medalis";
import { cariLomba } from "@/data/daftar-lomba";
import { gerak } from "@/lib/gerak";

export const metadata: Metadata = { title: "Masuk | Medalis" };

// Layar ini belum digambar di desain. Login masih tiruan: tidak ada akun yang dibuat.
export default async function Masuk({ searchParams }: { searchParams: Promise<{ lomba?: string; bidang?: string; baru?: string }> }) {
  const { lomba, bidang, baru } = await searchParams;
  const l = typeof lomba === "string" ? cariLomba(lomba) : undefined;
  const pilih = l ? `/pilih-lomba?lomba=${l.slug}&bidang=${encodeURIComponent(bidang ?? "")}` : "/pilih-lomba";
  const daftar = !!l || baru !== undefined;
  return (
    <main className="relative grid min-h-dvh place-items-center overflow-hidden p-4">
      <img src="/assets/hero-lengkung.svg" alt="" className="absolute inset-x-0 top-0 h-[70dvh] w-full" />
      <div className="kartu relative w-full max-w-md p-8 text-center shadow-angkat" {...gerak({ y: 40, s: 0.96, lama: 600 })}>
        <img src="/assets/logo.svg" alt="" width={56} height={56} className="mx-auto" {...gerak({ s: 0.3, tunda: 150, pegas: true })} />
        <h1 className="mt-4 text-2xl font-bold">{daftar ? "Daftar di" : "Masuk ke"} <Medalis /></h1>
        <p className="mt-2 text-sm text-muted">{l ? `Setelah masuk, kamu langsung menyiapkan ${l.edisi}. ` : ""}Pakai akun Google. Tanpa pasang aplikasi.</p>
        <Link href={daftar ? pilih : "/dashboard"} className="tombol-utama mt-6 w-full">{daftar ? "Daftar dengan Google" : "Masuk dengan Google"}</Link>
        <p className="mt-4 text-sm">{daftar ? "Sudah punya akun?" : "Belum punya akun?"} <Link href={daftar ? "/masuk" : "/masuk?baru"} className="font-semibold text-primary hover:underline">{daftar ? "Masuk" : "Daftar"}</Link></p>
        <p className="mt-4 text-kecil text-muted"><span className="tag mr-2">Contoh</span>Belum ada akun yang dibuat.</p>
        <Link href="/" className="mt-2 inline-flex min-h-12 items-center text-sm font-semibold text-primary hover:underline">Kembali ke beranda</Link>
      </div>
    </main>
  );
}
