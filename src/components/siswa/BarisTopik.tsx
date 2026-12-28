import { ProgressBar } from "@/components/ui/ProgressBar";

export function BarisTopik({ nama, persen, kanan, terlemah }: { nama: string; persen: number; kanan?: string; terlemah?: boolean }) {
  return (
    <li className="py-2">
      <p className="mb-1.5 flex items-center gap-2"><span className="font-medium">{nama}</span>{terlemah && <span className="tag whitespace-nowrap">Topik terlemah</span>}<strong className="ml-auto whitespace-nowrap font-semibold">{kanan ?? `${persen}%`}</strong></p>
      <ProgressBar persen={persen} label={nama} />
    </li>
  );
}
