import React from "react";
import DetailEvents from "@/components/EventBuat/detailevents/detailevent";
import { fetchDetailEvents } from "@/app/api/dataevent/get/getDetailEvents";
import { fetchStatusEvents } from "@/app/api/dataevent/get/getStatusEvents";
import { fetchDataPanitia } from "@/app/api/dataevent/get/getDataOutsideAnggata";
import { fetchDataPenyelenggara } from "@/app/api/dataevent/get/getDataPenyelenggara";
import { fetchAbsenEvent } from "@/app/api/dataevent/get/getDataAbses";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { searchPanitia?: string; searchPenyelenggara?: string; userId: string; page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const detailEvents = await fetchDetailEvents(params.id);
  const dataAbsenEvent = await fetchAbsenEvent(params.id, { search, page, limit });
  const searchPanitia = searchParams.searchPanitia || "";
  const searchPenyelenggara = searchParams.searchPenyelenggara || "";
  const userId = searchParams.userId ? parseInt(searchParams.userId) : undefined;
  const dataOutsideAnggota = await fetchDataPanitia({ searchPanitia, userId });
  const dataPenyelenggara = await fetchDataPenyelenggara({ searchPenyelenggara, userId });

  return (
    <>
      <DetailEvents detailEvents={detailEvents} dataOutsideAnggota={dataOutsideAnggota} dataPenyelenggara={dataPenyelenggara} dataAbsenEvent={dataAbsenEvent.data} page={dataAbsenEvent.page} total={dataAbsenEvent.total} />
    </>
  );
}

export const dynamic = "force-dynamic";
