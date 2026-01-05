import React from "react";
import { Metadata } from "next";
import TableTableLiveVideo from "@/components/vidio/LiveVideo/table-video";
import { fetchDataLive } from "@/app/api/dataLiveVideo/get/getlive";
import { fetchSummaryLiveStream } from "@/app/api/dataLiveVideo/get/getSummaryLive";
import CardLiveVideo from "@/components/vidio/LiveVideo/chartLive";

export const metadata: Metadata = {
  title: "Panel BRNR | Live Video",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataLive = await fetchDataLive({ search, page, limit });
  const dataSummaryLive = await fetchSummaryLiveStream();
  return (
    <>
      <CardLiveVideo dataSummaryLive={dataSummaryLive} />
      <TableTableLiveVideo dataLive={dataLive.data} currentPage={dataLive.pagination?.currentPage} totalPages={dataLive.pagination?.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
