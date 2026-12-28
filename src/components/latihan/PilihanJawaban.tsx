import { Check, X } from "lucide-react";

export function PilihanJawaban({ opsi, benar, dipilih, onPilih }: {
  opsi: string[]; benar: number; dipilih: number | undefined; onPilih: (i: number) => void;
}) {
  const sudah = dipilih !== undefined;
  return (
    <ul className="space-y-2.5">
      {opsi.map((teks, i) => {
        const tepat = sudah && i === benar;
        const keliru = sudah && i === dipilih && i !== benar;
        return (
          <li key={teks}>
            <button type="button" disabled={sudah} onClick={() => onPilih(i)}
              className={`flex min-h-[50px] w-full items-center gap-3 rounded-xl border-2 px-3 text-left transition-colors duration-200
                ${tepat ? "border-primary bg-navy-soft" : keliru ? "border-danger" : "border-line enabled:hover:border-primary"}`}>
              <span className={`grid size-7 shrink-0 place-items-center rounded-full text-kecil font-bold
                ${tepat ? "bg-primary text-on-dark" : keliru ? "bg-danger text-surface" : "bg-navy-soft text-primary"}`}>
                {"ABCD"[i]}
              </span>
              <span className="flex-1">{teks}</span>
              {tepat && <span className="flex items-center gap-2 text-kecil font-semibold text-primary"><Check aria-hidden size={16} />Jawaban benar</span>}
              {keliru && <span className="flex items-center gap-2 text-kecil font-semibold text-danger"><X aria-hidden size={16} />Jawabanmu</span>}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
