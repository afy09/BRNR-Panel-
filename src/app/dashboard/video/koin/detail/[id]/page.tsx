import React from "react";
import DetailKoinVideo from "@/components/vidio/koinVideo/editKoinVideo";
import { fetchDetailKoinVideo } from "@/app/api/dataKoinVideo/get/getDetailKoin";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Video - Edit Koin",
};
export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { searchPanitia?: string; searchPenyelenggara?: string; userId: string } }) {
  const detailKoinVideo = await fetchDetailKoinVideo(params.id);
  return (
    <>
      <DetailKoinVideo detailKoinVideo={detailKoinVideo} />
    </>
  );
}

export const dynamic = "force-dynamic";
