import React from "react";
import Provinsi from "@/components/Kepengurusan/table-provinsi";
import { Metadata } from "next";
import { fetchDataKepengurusanProvinsi } from "@/app/api/kepengurusan/provinsi/getTableProvinsi";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Nasional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; periode_id?: string; province_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const province_id = searchParams.province_id ? parseInt(searchParams.province_id) : undefined;
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;

  const dataProvinsi = await fetchDataKepengurusanProvinsi({ page, limit, search, periode_id, province_id });
  return (
    <>
      <Provinsi dataProvinsi={dataProvinsi.data} currentPage={dataProvinsi.currentPage} totalPage={dataProvinsi.totalPage} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
