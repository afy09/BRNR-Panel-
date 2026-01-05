import React from "react";
import { Metadata } from "next";
import TableMaintence from "@/components/Maintenance/table-maintenance";
import { fetchDataMaintenance } from "@/app/api/datamaintenance/get/getDataMaintenance";

export const metadata: Metadata = {
  title: "Panel BRNR | Mantenance",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataMaintenance = await fetchDataMaintenance({ search, page, limit });
  return (
    <>
      <TableMaintence dataMaintenance={dataMaintenance.maintenance} current_page={dataMaintenance.current_page} total_page={dataMaintenance.total_page} />
    </>
  );
}

export const dynamic = "force-dynamic";
