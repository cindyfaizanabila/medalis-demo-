import Link from "next/link";

/** Jejak halaman. Bagian terakhir adalah halaman ini. */
export function Remah({ jalur }: { jalur: [string, string?][] }) {
  return (
    <nav aria-label="Jejak halaman">
      <ol className="flex flex-wrap text-kecil">
        {jalur.map(([nama, href], i) => (
          <li key={nama} className="flex min-h-8 items-center">
            {i > 0 && <span aria-hidden className="mx-2 text-muted">/</span>}
            {href ? <Link href={href} className="text-primary hover:underline">{nama}</Link> : <span aria-current="page">{nama}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
