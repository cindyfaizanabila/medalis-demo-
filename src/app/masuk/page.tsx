import type { Metadata } from "next";
import { Suspense } from "react";
import { FormMasuk } from "@/components/masuk/FormMasuk";
import { MasukDariAlamat } from "@/components/masuk/MasukDariAlamat";

export const metadata: Metadata = { title: "Masuk | Medalis" };

// Login masih tiruan: tidak ada akun yang dibuat.
export default function Masuk() {
  return (
    <Suspense fallback={<FormMasuk awalDaftar={false} tujuanDaftar="/dashboard" />}>
      <MasukDariAlamat />
    </Suspense>
  );
}
