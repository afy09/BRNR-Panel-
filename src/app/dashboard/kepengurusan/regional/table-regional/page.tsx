import React from "react";
import Regional from "@/components/Kepengurusan/table-regional";
import { Metadata } from "next";
import { fetchDataKepengurusanRegional } from "@/app/api/kepengurusan/regional/getTableRegional";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Nasional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; periode_id?: string; regional_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const regional_id = searchParams.regional_id ? parseInt(searchParams.regional_id) : undefined;
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;

  const dataRegional = await fetchDataKepengurusanRegional({ page, limit, search, periode_id, regional_id });
  return (
    <>
      <Regional dataRegional={dataRegional.data} currentPage={dataRegional.currentPage} totalPage={dataRegional.totalPage} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
