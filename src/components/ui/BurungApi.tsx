/** Aksi yang dikenal public/burung-api.html. */
export const suruhBurung = (f: HTMLIFrameElement | null, aksi: "terbang" | "dadah" | "api") => f?.contentWindow?.postMessage(aksi, window.location.origin);

/** Burung api bergerak, maskot Tutor Olimpix. Hiasan saja: tautan atau tombolnya dibuat pemanggil.
    `rendah`: terbangnya rendah, untuk tempat sempit. `color-scheme` harus sama dengan isi iframe supaya latarnya tetap tembus di mode gelap. */
export const BurungApi = ({ ref, className, rendah }: { ref: React.Ref<HTMLIFrameElement>; className: string; rendah?: boolean }) => (
  <iframe ref={ref} src={`/burung-api.html${rendah ? "#rendah" : ""}`} title="Burung api" aria-hidden tabIndex={-1} className={`pointer-events-none absolute border-0 bg-transparent [color-scheme:light] ${className}`} onLoad={(e) => suruhBurung(e.currentTarget, "dadah")} />
);

/** Gambar diam burung api untuk ikon kecil. */
export const IkonTutor = ({ className }: { className: string }) => <img src="/assets/burung-api.webp" alt="" className={`shrink-0 object-contain ${className}`} />;
