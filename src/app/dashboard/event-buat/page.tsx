import React from "react";
import { Metadata } from "next";
import ChartEvent from "@/components/EventBuat/chart-event";
import TableEvent from "@/components/EventBuat/table-event";
import { fetchDataBuatEvents } from "@/app/api/dataevent/get/getDataEvents";
import { fetchSummaryEvents } from "@/app/api/dataevent/get/getSummaryEvent";
export const metadata: Metadata = {
  title: "Panel BRNR | Buat Event",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; isAdminKepengurusan?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const isAdminKepengurusan = searchParams.isAdminKepengurusan;
  const dataBuatEvents = await fetchDataBuatEvents({ search, page, limit, isAdminKepengurusan });
  const dataSummaryEvents = await fetchSummaryEvents();
  return (
    <div>
      <ChartEvent dataSummaryEvents={dataSummaryEvents} />
      <TableEvent dataBuatEvents={dataBuatEvents.events} currentPage={dataBuatEvents.currentPage} totalPages={dataBuatEvents.totalPages} />
    </div>
  );
}

export const dynamic = "force-dynamic";
