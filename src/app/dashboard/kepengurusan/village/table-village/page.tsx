import React from "react";
import Kelurahan from "@/components/Kepengurusan/table-kel";
import { Metadata } from "next";
import { fetchDataKepengurusanKelurahan } from "@/app/api/kepengurusan/kelurahan/getTableKel";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Kabupaten",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; periode_id?: string; village_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const village_id = searchParams.village_id ? parseInt(searchParams.village_id) : undefined;
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;

  const dataKelurahan = await fetchDataKepengurusanKelurahan({ page, limit, search, periode_id, village_id });
  return (
    <>
      <Kelurahan dataKelurahan={dataKelurahan.data} currentPage={dataKelurahan.currentPage} totalPage={dataKelurahan.totalPage} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
