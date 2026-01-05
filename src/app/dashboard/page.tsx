import React from "react";
import { Metadata } from "next";
import CardDataStats from "@/components/Dashboard/Charts/CardDataStats";
import { fetchSummaryBeranda } from "../api/databeranda/get/getSummaryBeranda";
import { fetchAnggota } from "../api/datapengguna/get/getPengguna";
import TableBeranda from "@/components/Dashboard/table";

export const metadata: Metadata = {
  title: "Panel BRNR | Beranda",
};

export default async function Home({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const dataSummaryBeranda = await fetchSummaryBeranda();
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";

  const dataAnggota = await fetchAnggota({ page, limit, search });

  return (
    <>
      <CardDataStats dataSummaryBeranda={dataSummaryBeranda} />
      <TableBeranda dataAnggota={dataAnggota.data} currentPage={dataAnggota.current_page} totalPage={dataAnggota.total_page} />
    </>
  );
}

export const dynamic = "force-dynamic";
