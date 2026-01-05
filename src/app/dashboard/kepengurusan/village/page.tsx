import React from "react";
import Kelurahan from "@/components/Kepengurusan/kelurahan";
import { Metadata } from "next";
import { fetchDataListKelurahan } from "@/app/api/kepengurusan/kelurahan/getKel";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Regional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; searchVillages?: string; periode_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const searchVillages = searchParams.searchVillages || "";
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;
  const dataKelurahan = await fetchDataListKelurahan({ page, limit, searchVillages });
  return (
    <>
      <Kelurahan dataKelurahan={dataKelurahan.data} current_page={dataKelurahan.current_page} total_page={dataKelurahan.total_page} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
