import { Footer } from "@/components/publik/Footer";
import { NavbarPublik } from "@/components/publik/NavbarPublik";

// Landing juga di sini, supaya navbar tidak dimuat ulang saat berpindah halaman.
export default function LayoutPublik({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavbarPublik />
      <main className="pt-[104px]">{children}</main>
      <Footer />
    </>
  );
}
