import type { Metadata } from "next";
import { BannerLatihan } from "@/components/siswa/BannerLatihan";
import { CariLomba } from "@/components/siswa/CariLomba";
import { Dasbor } from "@/components/siswa/Dasbor";
import { JadwalRiwayat } from "@/components/siswa/JadwalRiwayat";
import { KepalaDashboard } from "@/components/siswa/KepalaDashboard";
import { LombaTarget } from "@/components/siswa/LombaTarget";
import { PaketKelas } from "@/components/siswa/PaketKelas";

export const metadata: Metadata = { title: "Dashboard | Medalis" };

export default function Dashboard() {
  return <Dasbor><KepalaDashboard /><CariLomba /><BannerLatihan /><LombaTarget /><JadwalRiwayat /><PaketKelas /></Dasbor>;
}
