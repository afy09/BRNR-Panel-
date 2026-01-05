import React from "react";
import AturHarga from "@/components/Ppob/atur-harga/index";
import AturHargaPaketData from "@/components/Ppob/atur-harga/paket-data";
import { Metadata } from "next";
import { fetchAturHargaPaketData } from "@/app/api/ppob/ppob-atur-harga/paket-data/getPaketDataAturHarga";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB Atur Harga Pulsa",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const dataAturHargaPulsa = await fetchAturHargaPaketData({ page, limit, search });
  return (
    <>
      <div className="border rounded-lg">
        <AturHarga />
        <AturHargaPaketData dataAturHargaPulsa={dataAturHargaPulsa.data} current_page={dataAturHargaPulsa.current_page} total_page={dataAturHargaPulsa.total_page} total_data={dataAturHargaPulsa.total_data} />
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
