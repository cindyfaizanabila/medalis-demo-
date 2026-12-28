import { Search } from "lucide-react";

export function KotakCari({ nilai, onUbah }: { nilai: string; onUbah: (n: string) => void }) {
  return (
    <label className="block w-full max-w-[420px]">
      <span className="mb-2 block text-kecil text-muted">Cari lomba</span>
      <span className="flex h-11 items-center gap-2.5 rounded-full border-[1.5px] border-primary bg-surface px-4 transition-shadow duration-200 focus-within:[box-shadow:0_0_0_4px_color-mix(in_srgb,var(--primary)_16%,transparent)] sm:h-10">
        <Search aria-hidden size={16} className="shrink-0 text-muted" />
        <input type="search" value={nilai} onChange={(e) => onUbah(e.target.value)} placeholder="Nama lomba atau penyelenggara"
          className="w-full bg-transparent text-base !outline-none sm:text-sm placeholder:text-muted" />
      </span>
    </label>
  );
}
