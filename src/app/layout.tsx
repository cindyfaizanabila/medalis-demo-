import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { PengamatGerak } from "@/components/ui/PengamatGerak";
import { PenyediaKeadaan } from "@/lib/keadaan";
import { KUNCI } from "@/lib/kunci";
import "./globals.css";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-poppins" });

export const metadata: Metadata = {
  title: "Medalis",
  description: "Persiapan olimpiade online untuk siswa SD, SMP, dan SMA.",
  icons: { icon: "/assets/logo.svg" },
};

// Dijalankan sebelum halaman digambar, supaya mode gelap tidak berkedip terang dulu.
const skripAwal = `document.documentElement.classList.add("js");try{if(JSON.parse(localStorage.getItem("${KUNCI}")).gelap)document.documentElement.dataset.tema="gelap"}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={poppins.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: skripAwal }} /></head>
      <body><PenyediaKeadaan>{children}</PenyediaKeadaan><PengamatGerak /></body>
    </html>
  );
}
