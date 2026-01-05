import React from "react";
import DetailProvinsi from "@/components/Kepengurusan/detailNasional/detailProvinsi";
import { fetchDetailPenggurus } from "@/app/api/kepengurusan/detail/getDetailKepengurusan";

export default async function page({ params, searchParams }: { params: { id: number } } & { searchParams: { periode_id?: string; regional_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined; // Tangkap
  const provinse_id = searchParams.regional_id ? parseInt(searchParams.regional_id) : undefined;
  const detailPenggurus = await fetchDetailPenggurus(params.id);
  return (
    <>
      <DetailProvinsi detailPenggurus={detailPenggurus} searchParams={searchParams} />
    </>
  );
}
