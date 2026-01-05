import React from "react";
import { Metadata } from "next";
import { fetchDetailTransaksiRinci } from "@/app/api/datarincian/get/getDetailTransaksi";
import DetailTransaksiRinci from "@/components/RincianBrnr/detail-transaksi";

export const metadata: Metadata = {
  title: "Panel BRNR | Rincian Pembagaian BRNR",
};

export default async function DetailAnggota({ searchParams, params }: { params: { id: string }; searchParams: { page?: string; limit?: string; search?: string; areaId?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const areaId = searchParams.areaId ?? "";
  const detailRinci = await fetchDetailTransaksiRinci(params.id, { search, page, limit, areaId });
  return (
    <>
      <DetailTransaksiRinci detailRinciTrans={detailRinci.data} current_page={detailRinci.commentPagination.currentPage} total_page={detailRinci.commentPagination.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
