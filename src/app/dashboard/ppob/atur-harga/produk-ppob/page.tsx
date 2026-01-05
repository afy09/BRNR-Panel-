import React from "react";
import AturHarga from "@/components/Ppob/atur-harga/index";
import { Metadata } from "next";
import { fetchAturHargaProdukPpob } from "@/app/api/ppob/ppob-atur-harga/produk-ppob/getProdukPoob";
import AturHargaProdukPpob from "@/components/Ppob/atur-harga/produk-ppob";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB Atur Harga Produk PPOB",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const dataAturHargaProdukPpob = await fetchAturHargaProdukPpob({ page, limit, search });
  return (
    <>
      <div className="border rounded-lg">
        <AturHarga />
        <AturHargaProdukPpob dataAturHargaProdukPpob={dataAturHargaProdukPpob.data} current_page={dataAturHargaProdukPpob.current_page} total_page={dataAturHargaProdukPpob.total_page} total_data={dataAturHargaProdukPpob.total_data} />
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
