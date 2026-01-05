import React from "react";
import Kecamatan from "@/components/Kepengurusan/table-kec";
import { Metadata } from "next";
import { fetchDataKepengurusanKecamatan } from "@/app/api/kepengurusan/kecamatan/getTableKec";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Kabupaten",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; periode_id?: string; district_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const district_id = searchParams.district_id ? parseInt(searchParams.district_id) : undefined;
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;

  const dataKecamatan = await fetchDataKepengurusanKecamatan({ page, limit, search, periode_id, district_id });
  return (
    <>
      <Kecamatan dataKecamatan={dataKecamatan.data} currentPage={dataKecamatan.currentPage} totalPage={dataKecamatan.totalPage} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
