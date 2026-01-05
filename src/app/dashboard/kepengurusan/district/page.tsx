import React from "react";
import Kecamatan from "@/components/Kepengurusan/kecamatan";
import { Metadata } from "next";
import { fetchDataListKecamatan } from "@/app/api/kepengurusan/kecamatan/getKec";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Regional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; searchDistricts?: string; periode_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const searchDistricts = searchParams.searchDistricts || "";
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;
  const dataKecamatan = await fetchDataListKecamatan({ page, limit, searchDistricts });
  return (
    <>
      <Kecamatan dataKecamatan={dataKecamatan.data} current_page={dataKecamatan.current_page} total_page={dataKecamatan.total_page} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
