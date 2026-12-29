import type { Metadata } from "next";
import { Baloo_2, Poppins } from "next/font/google";
import { PenjagaAnak } from "@/components/belajar/PenjagaAnak";
import { PengamatGerak } from "@/components/ui/PengamatGerak";
import { PenyediaKeadaan } from "@/lib/keadaan";
import { KUNCI } from "@/lib/kunci";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });
// Khusus nama Tutor Olimpix (components/ui/Olimpix.tsx).
const baloo = Baloo_2({ subsets: ["latin"], weight: ["700"], variable: "--font-olimpix" });

export const metadata: Metadata = {
  title: "Medalis",
  description: "Persiapan olimpiade online untuk siswa SD, SMP, dan SMA.",
  icons: { icon: "/assets/logo.svg" },
};

const dasar = process.env.NEXT_PUBLIC_DASAR ?? ""; // subfolder di GitHub Pages

// Dijalankan sebelum halaman digambar, supaya mode gelap, sidebar, dan dashboard orang tua tidak berkedip dulu, dan Mode Anak tidak bisa dilewati.
const skripAwal = `document.documentElement.classList.add("js");try{const k=JSON.parse(localStorage.getItem("${KUNCI}"))||{},d=document.documentElement.dataset;if(k.gelap)d.tema="gelap";if(k.ciut)d.sidebar="ciut";const j=k.kelas;if(j&&(j.jenjang==="TK"||j.jenjang==="SD"&&/[123]$/.test(j.kelas)))d.bunda="";if(k.modeAnak&&location.pathname.replace(/\\/$/,"")!=="${dasar}/belajar")location.replace("${dasar}/belajar")}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${poppins.variable} ${baloo.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: skripAwal }} /></head>
      <body><PenyediaKeadaan><PenjagaAnak />{children}</PenyediaKeadaan><PengamatGerak /></body>
    </html>
  );
}
