/** Titik bercincin untuk garis waktu. */
export const Titik = ({ warna, className = "" }: { warna: string; className?: string }) => (
  <span aria-hidden className={`grid size-4 shrink-0 place-items-center rounded-full border-2 border-current bg-surface ${className}`} style={{ color: warna }}><span className="size-2 rounded-full bg-current" /></span>
);
