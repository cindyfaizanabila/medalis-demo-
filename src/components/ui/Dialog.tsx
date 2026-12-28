"use client";

import { useEffect, useRef } from "react";

export function Dialog({ buka, onTutup, judulId, className = "", children }: {
  buka: boolean; onTutup: () => void; judulId: string; className?: string; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    // Fokus ke dialognya, bukan ke tombol pertama, supaya tombol tutup tidak muncul berkotak.
    if (buka && !d.open) { d.showModal(); d.focus(); }
    if (!buka && d.open) d.close();
  }, [buka]);

  return (
    <dialog ref={ref} tabIndex={-1} onClose={onTutup} aria-labelledby={judulId}
      className={`!m-auto w-[min(520px,92vw)] rounded-3xl bg-surface p-0 text-ink !outline-none shadow-angkat ${className}`}>
      {children}
    </dialog>
  );
}
