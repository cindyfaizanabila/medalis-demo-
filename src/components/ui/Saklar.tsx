/** Gambar saklar. Tombolnya sendiri (role="switch") dibuat pemanggil. */
export const Saklar = ({ nyala, className = "" }: { nyala: boolean; className?: string }) => (
  <span aria-hidden className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${nyala ? "bg-gold" : "bg-muted"} ${className}`}><span className={`size-4 rounded-full bg-white transition-transform duration-200 ${nyala ? "translate-x-4" : ""}`} /></span>
);
