import React from "react";
import Kabupaten from "@/components/Kepengurusan/kabupaten";
import { Metadata } from "next";
import { fetchDataListKabupaten } from "@/app/api/kepengurusan/kabupaten/getKab";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Regional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; searchCities?: string; periode_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const searchCities = searchParams.searchCities || "";
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;
  const dataKabupaten = await fetchDataListKabupaten({ page, limit, searchCities });
  return (
    <>
      <Kabupaten dataKabupaten={dataKabupaten.data} current_page={dataKabupaten.current_page} total_page={dataKabupaten.total_page} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
