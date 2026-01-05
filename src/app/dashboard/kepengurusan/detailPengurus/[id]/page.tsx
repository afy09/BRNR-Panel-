import React from "react";
import DetailNasional from "@/components/Kepengurusan/detailNasional/detailNasional";
import { fetchDetailPenggurus } from "@/app/api/kepengurusan/detail/getDetailKepengurusan";

export default async function page({ params, searchParams }: { params: { id: number } } & { searchParams: { periode_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined; // Tangkap
  const detailPenggurus = await fetchDetailPenggurus(params.id);
  return (
    <>
      <DetailNasional detailPenggurus={detailPenggurus} searchParams={searchParams} />
    </>
  );
}
