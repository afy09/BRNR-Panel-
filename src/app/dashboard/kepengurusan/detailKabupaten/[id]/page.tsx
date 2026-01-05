import React from "react";
import DetailKabupaten from "@/components/Kepengurusan/detailNasional/detailKab";
import { fetchDetailPenggurus } from "@/app/api/kepengurusan/detail/getDetailKepengurusan";

export default async function page({ params, searchParams }: { params: { id: number } } & { searchParams: { periode_id?: string; city_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined; // Tangkap
  const city_id = searchParams.city_id ? parseInt(searchParams.city_id) : undefined;
  const detailPenggurus = await fetchDetailPenggurus(params.id);
  return (
    <>
      <DetailKabupaten detailPenggurus={detailPenggurus} searchParams={searchParams} />
    </>
  );
}
