"use client";

import { useEffect, useState } from "react";

/** Tombol untuk halaman yang belum dibangun: menampilkan pesan singkat. */
export function Segera({ children, className, label, pesan = "Halaman ini belum dibuat." }: {
  children: React.ReactNode; className?: string; label?: string; pesan?: string;
}) {
  const [tampil, setTampil] = useState(false);
  useEffect(() => {
    if (!tampil) return;
    const t = setTimeout(() => setTampil(false), 2500);
    return () => clearTimeout(t);
  }, [tampil]);

  return (
    <>
      <button type="button" className={className} aria-label={label} onClick={() => setTampil(true)}>
        {children}
      </button>
      {tampil && (
        <span role="status" className="fixed bottom-6 left-1/2 z-50 w-max max-w-[90vw] -translate-x-1/2 rounded-full bg-dark px-6 py-3 text-sm font-medium text-on-dark">
          {pesan}
        </span>
      )}
    </>
  );
}
