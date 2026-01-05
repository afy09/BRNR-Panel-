import React from "react";
import { Metadata } from "next";
import TableKoinVideo from "@/components/vidio/koinVideo/tableKoinVideo";
import { fetchDataKoinVideo } from "@/app/api/dataKoinVideo/get/getKoin";

export const metadata: Metadata = {
  title: "Panel BRNR | Koin Video",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataKoinVideo = await fetchDataKoinVideo({ search, page, limit });
  return (
    <>
      <TableKoinVideo dataKoinVideo={dataKoinVideo.data} currentPage={dataKoinVideo.pagination.currentPage} totalPages={dataKoinVideo.pagination.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
