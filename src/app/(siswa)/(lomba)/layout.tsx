/** Halaman milik satu lomba. Hurufnya sedikit lebih kecil daripada halaman siswa lain (lihat .lomba-siswa). */
export default function LayoutLomba({ children }: { children: React.ReactNode }) {
  return <div className="lomba-siswa space-y-5">{children}</div>;
}
