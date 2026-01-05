import React from "react";
import ChartEventPengguna from "@/components/EventPengguna/chart-event-pengguna";
import TablePendaftarEvent from "@/components/EventPengguna/table-daftar-event";
import { Metadata } from "next";
import { fetchPendaftarEvents } from "@/app/api/dataevent/get/getPendaftarEvents";
import { fetchSummaryPendaftarEvents } from "@/app/api/dataevent/get/getSummaryPendaftarEvent";
export const metadata: Metadata = {
  title: "Panel BRNR | Daftar Pendaftar Event",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataPendaftarEvents = await fetchPendaftarEvents({ search, page, limit });
  const dataSummaryPendaftar = await fetchSummaryPendaftarEvents();
  return (
    <div>
      <ChartEventPengguna dataSummaryPendaftar={dataSummaryPendaftar} />
      <TablePendaftarEvent dataPendaftarEvents={dataPendaftarEvents.data} page={dataPendaftarEvents.page} total={dataPendaftarEvents.total} />
    </div>
  );
}

export const dynamic = "force-dynamic";
