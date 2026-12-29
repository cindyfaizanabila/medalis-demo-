"use client";

import { ArrowRight, Lightbulb, MessageCircleQuestion, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { BurungApi, suruhBurung } from "@/components/ui/BurungApi";
import { Olimpix } from "@/components/ui/Olimpix";
import { KUOTA, pancinganSoal, type Pesan } from "@/data/tutor";
import { gerak } from "@/lib/gerak";
import { useKeadaan } from "@/lib/keadaan";
import { targetAktif } from "@/lib/target";
import { BelumAda, TanpaTarget } from "./BelumAda";
import { Judul } from "./Judul";
import { DaftarPesan, KotakTulis } from "./Percakapan";

const caraKerja = [
  [MessageCircleQuestion, "Tutor bertanya balik supaya kamu menemukan caranya sendiri."],
  [Lightbulb, "Minta petunjuk kapan saja. Tutor tidak memberi jawaban akhir."],
  [ShieldCheck, "Tutor nonaktif selama tryout."],
] as const;

/** Tutor untuk lomba yang sedang dibuka. Pertanyaan di luar lomba ada di TutorUmum.tsx. */
export function Tutor() {
  const k = useKeadaan();
  const t = targetAktif(k);
  const [pesan, setPesan] = useState<Pesan[]>([]);
  const [tulis, setTulis] = useState("");
  const [mengetik, setMengetik] = useState(false);
  const burung = useRef<HTMLIFrameElement>(null);
  const dipakai = pesan.filter((p) => p.dari === "siswa").length;
  const sisa = KUOTA - k.tanya;

  // Dari modul atau latihan: pertanyaannya sudah terisi, tinggal dikirim.
  useEffect(() => { const tanya = new URLSearchParams(window.location.search).get("tanya"); if (tanya) setTulis(tanya.slice(0, 500)); }, []);
  useEffect(() => {
    if (!mengetik) return;
    const j = setTimeout(() => { setPesan((p) => [...p, { dari: "tutor", teks: pancinganSoal[(dipakai - 1) % pancinganSoal.length] }]); setMengetik(false); }, 900);
    return () => clearTimeout(j);
  }, [mengetik, dipakai]);

  if (!t) return <TanpaTarget />;
  if (k.ujian) return <><Judul judul={<Olimpix />} /><BelumAda judul="Tutor nonaktif selama tryout" teks="Tryout Paket 2 masih berjalan. Tutor bisa dipakai lagi setelah jawabanmu dikumpulkan." href="/ujian" tombol="Lanjutkan Tryout" /></>;

  const kirim = (teks: string) => {
    if (!teks.trim() || mengetik || sisa <= 0) return;
    setPesan((p) => [...p, { dari: "siswa", teks: teks.trim() }]);
    k.tambahTanya();
    setTulis("");
    setMengetik(true);
    suruhBurung(burung.current, "api");
  };
  const topik = t.topik.find((x) => x.terlemah)?.nama;
  const saran = ["Aku bingung mulai dari mana", topik ? `Bantu aku memahami ${topik}` : `Bantu aku belajar ${t.bidang}`, "Beri aku petunjuk, bukan jawabannya", "Cek langkah pengerjaanku"];
  const sapaan: Pesan = { dari: "tutor", teks: `Hai ${k.nama}! Mau membahas soal ${t.nama} yang mana? Tulis soalnya, atau ceritakan bagian yang membingungkan.` };

  return (
    <>
      <Judul judul={<Olimpix />}><span className="tag">Contoh</span></Judul>
      <div className="grid items-start gap-4 xl:grid-cols-[1fr_300px]">
        <section aria-label="Percakapan" className="kartu flex h-[max(420px,calc(100dvh-250px))] flex-col overflow-hidden shadow-angkat lg:h-[max(420px,calc(100dvh-180px))]" {...gerak({ y: 20, tunda: 60, lama: 450 })}>
          <div className="latar-olimpix relative flex h-[104px] shrink-0 items-center overflow-hidden px-4 sm:px-5">
            <p className="relative z-10"><strong className="flex items-center gap-1.5 text-[22px]"><Olimpix teks="Olimpix" /><Sparkles aria-hidden size={18} /></strong><span className="font-medium">{mengetik ? "Sedang berpikir…" : `Khusus ${t.nama}`}</span></p>
            <BurungApi ref={burung} className="bottom-0 right-0 h-[132px] w-[190px] sm:w-[300px]" />
          </div>
          <DaftarPesan pesan={[sapaan, ...pesan]} mengetik={mengetik} />
          <div className="border-t border-line p-3 sm:p-4">
            {!pesan.length && <ul className="tanpa-gulungan mb-3 flex gap-2 overflow-x-auto max-sm:-mx-3 max-sm:px-3 sm:flex-wrap">{saran.map((s) => <li key={s} className="shrink-0"><button type="button" onClick={() => kirim(s)} className="min-h-10 rounded-full border border-line px-3.5 text-left text-kecil font-medium transition-colors duration-200 hover:border-primary hover:bg-navy-soft lg:min-h-8">{s}</button></li>)}</ul>}
            <KotakTulis tulis={tulis} setTulis={setTulis} kirim={kirim} mengetik={mengetik} sisa={sisa} />
          </div>
        </section>
        <aside className="space-y-4" {...gerak({ y: 20, tunda: 130, lama: 450 })}>
          <Link href="/tutor-olimpix" className="kartu flex min-h-[60px] items-center justify-between gap-3 px-5 py-3 shadow-angkat transition-colors duration-200 hover:border-primary"><span className="leading-snug"><strong className="block font-semibold">Tanya hal lain</strong><span className="text-kecil text-muted">Pelajaran sekolah atau cara belajar</span></span><ArrowRight aria-hidden size={17} className="shrink-0 text-primary" /></Link>
          <section className="kartu p-5 shadow-angkat">
            <h2 className="text-base font-semibold">Sisa pertanyaan hari ini</h2>
            <p className="mt-2"><strong className="text-[28px] leading-none">{sisa}</strong> <span className="text-muted">dari {KUOTA}</span></p>
            <p className="mt-2 text-kecil text-muted">Premium mendapat 50 pertanyaan per hari.</p>
          </section>
          <section className="kartu p-5 shadow-angkat">
            <h2 className="text-base font-semibold">Cara kerja Tutor</h2>
            <ul className="mt-3 space-y-3 text-kecil">{caraKerja.map(([Ikon, teks]) => <li key={teks} className="flex gap-2.5"><Ikon aria-hidden size={17} className="mt-px shrink-0 text-primary" />{teks}</li>)}</ul>
          </section>
        </aside>
      </div>
    </>
  );
}
