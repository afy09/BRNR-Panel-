import DetailRincian from "@/components/RincianBrnr/detail-rinci";
import { Metadata } from "next";
import { fetchDetailRinci } from "@/app/api/datarincian/get/getDetailRinci";

export const metadata: Metadata = {
  title: "Panel BRNR | Rincian Pembagaian BRNR",
};

export default async function DetailAnggota({ searchParams, params }: { params: { id: string }; searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const detailRinci = await fetchDetailRinci(params.id, { search, page, limit });
  return (
    <>
      <DetailRincian detailRinci={detailRinci.data} current_page={detailRinci.commentPagination.currentPage} total_page={detailRinci.commentPagination.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
