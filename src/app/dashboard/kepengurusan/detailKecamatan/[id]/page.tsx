import React from "react";
import DetailKecamatan from "@/components/Kepengurusan/detailNasional/detailKec";
import { fetchDetailPenggurus } from "@/app/api/kepengurusan/detail/getDetailKepengurusan";

export default async function page({ params, searchParams }: { params: { id: number } } & { searchParams: { periode_id?: string; district_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined; // Tangkap
  const district_id = searchParams.district_id ? parseInt(searchParams.district_id) : undefined;
  const detailPenggurus = await fetchDetailPenggurus(params.id);
  return (
    <>
      <DetailKecamatan detailPenggurus={detailPenggurus} searchParams={searchParams} />
    </>
  );
}
