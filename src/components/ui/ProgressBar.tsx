export function ProgressBar({ persen, label, jalur = "bg-navy-soft" }: { persen: number; label: string; jalur?: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={persen} aria-valuemin={0} aria-valuemax={100}
      className={`h-2 overflow-hidden rounded-full ${jalur}`}>
      <div className="isi-progres h-full rounded-full bg-gold transition-[width] duration-700" style={{ width: `${persen}%` }} />
    </div>
  );
}
