import React from "react";
import { Metadata } from "next";
import TableMerchandise from "@/components/Merchandise/table-merchandise";
import { fetchDataMerchandise } from "@/app/api/datamerchandise/get/getDataMerchandise";

export const metadata: Metadata = {
  title: "Panel BRNR | Merchandise",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataMerchandise = await fetchDataMerchandise({ search, page, limit });
  return (
    <>
      <TableMerchandise dataMerchandise={dataMerchandise.items} currentPage={dataMerchandise.pagination.currentPage} totalPages={dataMerchandise.pagination.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
