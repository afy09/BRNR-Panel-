import React from "react";
import { fetchDetailMerchandise } from "@/app/api/datamerchandise/get/getDetailMerchandise";
import EditProduk from "@/components/Merchandise/edit-merchandise";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { searchPanitia?: string; searchPenyelenggara?: string; userId: string } }) {
  const detailMerchandise = await fetchDetailMerchandise(params.id);

  return (
    <>
      <EditProduk detailMerchandise={detailMerchandise} />
    </>
  );
}

export const dynamic = "force-dynamic";
