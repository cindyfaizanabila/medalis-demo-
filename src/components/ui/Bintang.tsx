import { Star } from "lucide-react";

export function Bintang({ ukuran = 13 }: { ukuran?: number }) {
  return (
    <span role="img" aria-label="Bintang 5 dari 5 (contoh)" className="flex gap-0.5 text-gold">
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} aria-hidden size={ukuran} fill="currentColor" />)}
    </span>
  );
}
