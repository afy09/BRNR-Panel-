import React from "react";
import TambahGambar from "@/components/Merchandise/tambah-produk";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel BRNR | Merchandise - Tambah Produk",
};
export default async function page() {
  return (
    <>
      <TambahGambar />
    </>
  );
}

export const dynamic = "force-dynamic";
