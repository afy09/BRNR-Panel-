import React from "react";
import TambahGambar from "@/components/UnggahGambar/TambahGambar";
import { Metadata } from "next";
import { fetchDataProvinsi } from "@/app/api/kepengurusan/provinsi/getProvinsi";

export const metadata: Metadata = {
  title: "Panel BRNR | Unggah Gambar - Tambah Gambar",
};
export default async function page() {
  const dataProvinsi = await fetchDataProvinsi();
  return (
    <>
      <TambahGambar dataProvinsi={dataProvinsi} />
    </>
  );
}

export const dynamic = "force-dynamic";
