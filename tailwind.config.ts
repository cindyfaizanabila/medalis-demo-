import type { Config } from "tailwindcss";

// Semua warna diambil dari variabel CSS di globals.css (DESIGN.md bagian 2).
const warna = [
  "bg", "surface", "navy-soft", "gold-soft", "primary", "gold", "gold-text", "ink", "muted", "line",
  "dark", "on-dark", "on-dark-muted", "danger", "kuning", "teal", "oranye", "langit", "wa", "biru", "hijau",
];

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: Object.fromEntries(warna.map((n) => [n, `var(--${n})`])),
      // Ukurannya variabel, supaya halaman siswa bisa lebih kecil daripada halaman publik (globals.css).
      fontSize: { kecil: "var(--t-kecil)", sm: ["var(--t-sm)", "1.43"], base: ["var(--t-base)", "1.5"], lg: ["var(--t-lg)", "1.55"] },
      fontFamily: { sans: ["var(--font-poppins)", "sans-serif"] },
      boxShadow: { angkat: "0 8px 24px rgba(15, 27, 51, 0.08)" },
    },
  },
};
export default config;
