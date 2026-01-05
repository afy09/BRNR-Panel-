import React from "react";
import TambahEvent from "@/components/EventBuat/BuatEvent/TambahEvent";
import { fetchDataPanitia } from "@/app/api/dataevent/get/getDataOutsideAnggata";
import { fetchDataPenyelenggara } from "@/app/api/dataevent/get/getDataPenyelenggara";

export default async function page({ searchParams }: { searchParams: { searchPanitia?: string; searchPenyelenggara?: string; userId: string } }) {
  const searchPanitia = searchParams.searchPanitia || "";
  const searchPenyelenggara = searchParams.searchPenyelenggara || "";
  const userId = searchParams.userId ? parseInt(searchParams.userId) : undefined;

  const dataOutsideAnggota = await fetchDataPanitia({ searchPanitia, userId });
  const dataPenyelenggara = await fetchDataPenyelenggara({ searchPenyelenggara, userId });
  return (
    <div>
      <TambahEvent dataOutsideAnggota={dataOutsideAnggota} dataPenyelenggara={dataPenyelenggara} />
    </div>
  );
}

export const dynamic = "force-dynamic";
