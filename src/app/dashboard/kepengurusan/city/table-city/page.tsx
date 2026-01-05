import React from "react";
import Kabupaten from "@/components/Kepengurusan/table-kab";
import { Metadata } from "next";
import { fetchDataKepengurusanKabupaten } from "@/app/api/kepengurusan/kabupaten/getTableKab";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Kabupaten",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; periode_id?: string; city_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const city_id = searchParams.city_id ? parseInt(searchParams.city_id) : undefined;
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;

  const dataKabupaten = await fetchDataKepengurusanKabupaten({ page, limit, search, periode_id, city_id });
  return (
    <>
      <Kabupaten dataKabupaten={dataKabupaten.data} currentPage={dataKabupaten.currentPage} totalPage={dataKabupaten.totalPage} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
