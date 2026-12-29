// Dijalankan setelah `next build` untuk GitHub Pages: merapikan folder out/.
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const dasar = process.env.NEXT_PUBLIC_DASAR;
if (!dasar) throw new Error("NEXT_PUBLIC_DASAR belum diisi, misalnya /medalis-demo-");

const semua = readdirSync("out", { recursive: true }).map((n) => join("out", n)).filter((n) => statSync(n).isFile());

// 1. Situsnya ada di subfolder, sedangkan alamat berkas public/ ditulis "/assets/...". Tambahkan nama subfoldernya.
for (const n of semua.filter((n) => /\.(html|js|css|txt)$/.test(n))) {
  const isi = readFileSync(n, "utf8");
  const baru = isi.replace(/(["'`(])\/(assets\/|burung-api\.html)/g, `$1${dasar}/$2`);
  if (baru !== isi) writeFileSync(n, baru);
}

// 2. berita.html dan folder berita/ ada bersamaan. Salin jadi berita/index.html supaya /berita dan /berita/ sama-sama terbuka.
for (const n of semua.filter((n) => n.endsWith(".html"))) {
  const folder = n.slice(0, -".html".length);
  if (existsSync(folder)) copyFileSync(n, join(folder, "index.html"));
}
