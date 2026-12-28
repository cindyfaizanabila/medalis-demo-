import { NavbarLomba } from "@/components/siswa/NavbarLomba";
import { Sidebar } from "@/components/siswa/Sidebar";

export default function LayoutSiswa({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Sidebar />
      <main className="ringkas lg:ml-[232px]">
        <NavbarLomba />
        <div className="px-4 pb-14 pt-6 lg:px-8 lg:pt-7"><div className="mx-auto max-w-[1028px] space-y-7">{children}</div></div>
      </main>
    </>
  );
}
