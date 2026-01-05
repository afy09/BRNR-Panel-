import { Metadata } from "next";
import TableVideo from "@/components/vidio/table-video";
import { fetchDataVideo } from "@/app/api/datavideo/get/getListVideo";
import { fetchSummaryVideo } from "@/app/api/datavideo/get/getSummaryVideo";
import CardDataVidio from "@/components/vidio/chart-video";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Video",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataVideo = await fetchDataVideo({ search, page, limit });
  const dataSummaryVideo = await fetchSummaryVideo();
  return (
    <>
      <CardDataVidio dataSummaryVideo={dataSummaryVideo} />
      <TableVideo dataVideo={dataVideo.data} currentPage={dataVideo.pagination.currentPage} totalPages={dataVideo.pagination.totalPages} />
    </>
  );
}
