"use client";

import { gerak } from "@/lib/gerak";

/** Medali berlogo Medalis yang tergantung dari tepi atas dan berayun. */
const Medali = ({ semangat }: { semangat: boolean }) => (
  <div aria-hidden className={`medali-ayun absolute right-[4%] top-0 w-[60px] sm:right-[9%] sm:w-[104px] lg:right-[11%] lg:w-[clamp(104px,15dvh,148px)] ${semangat ? "medali-semangat" : ""}`}>
    <svg viewBox="0 0 160 330" className="block w-full overflow-visible">
      <path d="M58 -40H102V176L80 192L58 176Z" fill="#1e3a6e" /><path d="M73 -40H87V187L80 192L73 187Z" fill="#fff" />
      <rect x="66" y="182" width="28" height="16" rx="8" fill="#0f1b33" />
      <circle cx="80" cy="262" r="68" fill="#a86f08" opacity=".28" transform="translate(0 7)" />
      <circle cx="80" cy="260" r="68" fill="#fff6dc" /><circle cx="80" cy="260" r="57" fill="#1e3a6e" />
      <circle cx="80" cy="260" r="50" fill="none" stroke="#f9c434" strokeWidth="2" strokeDasharray="1 7" strokeLinecap="round" />
      <image href="/assets/logo.svg" x="51" y="231" width="58" height="58" />
    </svg>
  </div>
);

/** Sisi kiri halaman masuk: dua siswa di depan lingkaran navy, satu pita yang menggambar dirinya sendiri, dan medali. */
export function PanggungMasuk({ judul, semangat }: { judul: string; semangat: boolean }) {
  // Lapisan bergeser tipis mengikuti kursor (--gx dan --gy, dari -1 sampai 1).
  const geser = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const k = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--gx", String(((e.clientX - k.left) / k.width) * 2 - 1));
    e.currentTarget.style.setProperty("--gy", String(((e.clientY - k.top) / k.height) * 2 - 1));
  };
  const diam = (e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.setProperty("--gx", "0"); e.currentTarget.style.setProperty("--gy", "0"); };
  return (
    <section aria-label="Medalis" onPointerMove={geser} onPointerLeave={diam} className="panggung-masuk relative h-[40dvh] min-h-[270px] overflow-hidden lg:h-auto lg:min-h-dvh">
      <svg aria-hidden viewBox="0 0 800 900" preserveAspectRatio="xMidYMin slice" className="lapis absolute inset-0 size-full" style={{ "--jauh": "-6px" } as React.CSSProperties}>
        <path className="pita-masuk" pathLength={1} d="M-60 470C90 300 250 300 250 420C250 520 110 510 130 400C160 230 470 210 560 380C620 490 730 470 860 330" fill="none" stroke="#f7d272" strokeWidth="46" strokeLinecap="round" />
      </svg>
      <div aria-hidden className="lapis absolute bottom-0 left-1/2 aspect-square h-[88%] lg:h-[min(66%,46vw)]" style={{ "--jauh": "8px" } as React.CSSProperties}>
        <div className="size-full -translate-x-1/2 translate-y-[16%]"><div className="size-full rounded-full bg-primary" {...gerak({ s: 0, o: 1, tunda: 100, lama: 1000, pegas: true })} /></div>
      </div>
      <Medali semangat={semangat} />
      <div className="lapis absolute inset-x-0 bottom-0 h-[86%] lg:h-[62%]" style={{ "--jauh": "14px" } as React.CSSProperties}>
        <img src="/assets/masuk-siswa.webp" alt="Dua siswa SMA tersenyum, salah satunya memegang ponsel yang membuka Medalis" className="size-full origin-bottom object-contain object-bottom" {...gerak({ y: 160, s: 0.92, tunda: 350, lama: 1000, pegas: true })} />
      </div>
      <p key={judul} className="absolute left-[9%] top-[15%] hidden max-w-[56%] text-[clamp(30px,3.3vw,50px)] font-bold leading-[1.12] tracking-[-.02em] text-ink lg:block">
        {judul.split(" ").map((kata, i) => <span key={i} className="inline-block whitespace-pre" {...gerak({ y: 28, tunda: 200 + i * 70, lama: 600 })}>{kata} </span>)}
      </p>
    </section>
  );
}
