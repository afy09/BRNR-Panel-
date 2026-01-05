import React from "react";
import DetailKelurahan from "@/components/Kepengurusan/detailNasional/detailKel";
import { fetchDetailPenggurus } from "@/app/api/kepengurusan/detail/getDetailKepengurusan";

export default async function page({ params, searchParams }: { params: { id: number } } & { searchParams: { periode_id?: string; village_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;
  const village_id = searchParams.village_id ? parseInt(searchParams.village_id) : undefined;
  const detailPenggurus = await fetchDetailPenggurus(params.id);
  return (
    <>
      <DetailKelurahan detailPenggurus={detailPenggurus} searchParams={searchParams} />
    </>
  );
}
