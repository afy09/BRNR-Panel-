import React from "react";
import { fetchDetailVideo } from "@/app/api/datavideo/get/getDetailVideo";
import DetailVideo from "@/components/vidio/detailvideo";
import { fetchKomenVideo } from "@/app/api/datavideo/get/getComentVideo";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const detailVideo = await fetchDetailVideo(params.id);
  const dataKomen = await fetchKomenVideo(params.id, { search, page, limit });

  return (
    <>
      <DetailVideo detailVideo={detailVideo} dataKomen={dataKomen?.comments_video} currentPage={dataKomen?.commentPagination?.currentPage} totalPages={dataKomen?.commentPagination?.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
