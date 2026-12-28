import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Latihan } from "@/components/latihan/Latihan";
import { latihan } from "@/data/soal";

export const metadata: Metadata = { title: "Latihan | Medalis" };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(latihan).map((topik) => ({ topik }));

export default async function Halaman({ params }: { params: Promise<{ topik: string }> }) {
  const data = latihan[(await params).topik];
  if (!data) notFound();
  return <Latihan {...data} />;
}
