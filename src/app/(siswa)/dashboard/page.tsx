import type { Metadata } from "next";
import { BannerLatihan } from "@/components/siswa/BannerLatihan";
import { JadwalRiwayat } from "@/components/siswa/JadwalRiwayat";
import { KepalaDashboard } from "@/components/siswa/KepalaDashboard";
import { LombaTarget } from "@/components/siswa/LombaTarget";
import { PaketKelas } from "@/components/siswa/PaketKelas";

export const metadata: Metadata = { title: "Dashboard | Medalis" };

export default function Dashboard() {
  return <><KepalaDashboard /><BannerLatihan /><LombaTarget /><JadwalRiwayat /><PaketKelas /></>;
}
