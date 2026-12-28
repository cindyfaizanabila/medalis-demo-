/** Foto profil bulat: wajah dari gambar siswa di dashboard. */
export const FotoSiswa = ({ className = "size-9" }: { className?: string }) => (
  <span aria-hidden className={`relative block shrink-0 overflow-hidden rounded-full bg-kuning ${className}`}>
    <img src="/assets/dashboard-siswa.png" alt="" className="absolute left-[-73%] top-[-46%] w-[300%] max-w-none" />
  </span>
);
