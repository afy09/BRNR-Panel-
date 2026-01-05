import React from "react";
import { fetchDetailLive } from "@/app/api/dataLiveVideo/get/getDetailLive";
import DetailLive from "@/components/vidio/LiveVideo/detailLive";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { searchPanitia?: string; searchPenyelenggara?: string; userId: string } }) {
  const detailLive = await fetchDetailLive(params.id);

  return (
    <>
      <DetailLive detailLive={detailLive} />
    </>
  );
}

export const dynamic = "force-dynamic";
