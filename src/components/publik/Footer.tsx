import Link from "next/link";
import { Medalis } from "@/components/ui/Medalis";
import { Segera } from "@/components/ui/Segera";
import { gerak } from "@/lib/gerak";

// Tautan kosong: halamannya tidak ada di desain.
const kolom: [string, [string, string?][]][] = [
  ["Belajar", [["Modul Belajar", "/materi"], ["Daftar Lomba", "/lomba"], ["Tryout", "/tryout"], ["Tutor Olimpix", "/tutor-olimpix"]]],
  ["Medalis", [["Berita", "/berita"], ["Testimoni", "/testimoni"], ["Paket Belajar", "/paket"]]],
  ["Bantuan", [["Hubungi Kami"], ["Kebijakan Privasi"]]],
];
const gaya = "flex min-h-9 items-center text-left hover:underline";

export function Footer() {
  return (
    <footer className="di-gelap bg-gradient-to-r [clip-path:ellipse(150%_100%_at_50%_100%)] lg:[clip-path:ellipse(100%_100%_at_50%_100%)] from-dark to-primary text-on-dark-muted">
      <div data-adegan className="mx-auto max-w-[1028px] px-4 pb-8 pt-20 text-sm">
        <div className="grid gap-8 sm:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="space-y-2" {...gerak({ y: 36 })}>
            <p className="text-lg font-bold text-on-dark"><Medalis /></p>
            <p>Platform persiapan olimpiade online untuk siswa SD, SMP, dan SMA.</p>
            <p>WhatsApp: [nomor CP]</p>
            <p>Email: [alamat email]</p>
          </div>
          {kolom.map(([judul, isi], i) => (
            <div key={judul} {...gerak({ y: 36, tunda: 90 + i * 90 })}>
              <h2 className="font-bold text-on-dark">{judul === "Medalis" ? <Medalis /> : judul}</h2>
              <ul>{isi.map(([n, href]) => <li key={n}>{href ? <Link href={href} className={gaya}>{n}</Link> : <Segera className={gaya}>{n}</Segera>}</li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2 border-t pt-5 [border-color:rgba(248,250,252,.12)]">
          <p>© 2026 <Medalis />. Hak cipta dilindungi.</p><p>medalisapp.com</p>
        </div>
      </div>
    </footer>
  );
}
