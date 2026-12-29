import { NavbarLomba } from "@/components/siswa/NavbarLomba";
import { Sidebar } from "@/components/siswa/Sidebar";

export default function LayoutSiswa({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />
      <main className="ringkas lg:ml-[--sisi] lg:transition-[margin] lg:duration-200">
        <NavbarLomba />
        <div className="px-4 pb-10 pt-5 lg:px-6"><div className="mx-auto max-w-[1160px] space-y-5">{children}</div></div>
      </main>
    </>
  );
}
