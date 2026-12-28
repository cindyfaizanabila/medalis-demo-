/** Deret pil untuk memilih satu dari beberapa pilihan. */
export function PilPilihan({ label, pilihan, dipilih, onPilih, gaya = "penuh", className = "" }: {
  label: string; pilihan: { nilai: string; teks?: string }[]; dipilih: string; onPilih: (n: string) => void;
  gaya?: "penuh" | "garis"; className?: string;
}) {
  return (
    <div role="group" aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {pilihan.map(({ nilai, teks }) => {
        const aktif = nilai === dipilih;
        const warna = gaya === "penuh"
          ? aktif ? "border-primary bg-primary font-bold text-on-dark" : "border-primary bg-surface font-bold text-primary hover:bg-navy-soft"
          : aktif ? "border-primary bg-navy-soft font-bold" : "border-line bg-surface hover:border-primary";
        return (
          <button key={nilai} type="button" aria-pressed={aktif} onClick={() => onPilih(nilai)}
            className={`min-h-11 rounded-full border-[1.5px] px-4 text-sm sm:min-h-10 ${warna}`}>{teks ?? nilai}</button>
        );
      })}
    </div>
  );
}
