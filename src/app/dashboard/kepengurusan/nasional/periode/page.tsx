import React from "react";
import PeriodeNasional from "@/components/Kepengurusan/periode/nasional";
import { Metadata } from "next";
import { fetchDataKepengurusan } from "@/app/api/kepengurusan/nasional/getNasional";
import { fetchDataYearPeriode } from "@/app/api/kepengurusan/periode/periode_year/getPeriode";
import { fetchListPeriodeNasional } from "@/app/api/kepengurusan/periode/periode_nasional/get/getListPeriodeNasional";
import { fetchDataSearchAnggota } from "@/app/api/kepengurusan/searchanggota/getSearchAnggota";
import SearchNoAnggota from "@/components/Kepengurusan/searchNoAnggota/searchNoAnggota";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Nasional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; searchKepengurusan?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const searchKepengurusan = searchParams.searchKepengurusan || "";

  const dataNasional = await fetchDataKepengurusan({ page, limit, search });
  const dataSeacrhAnggota = await fetchDataSearchAnggota({ searchKepengurusan });
  const dataPeriodeYear = await fetchDataYearPeriode();
  const dataListPeriodeNasional = await fetchListPeriodeNasional();
  return (
    <>
      <SearchNoAnggota dataSeacrhAnggota={dataSeacrhAnggota} />
      <PeriodeNasional dataNasional={dataNasional.data} currentPage={dataNasional.currentPage} totalPage={dataNasional.totalPage} dataPeriodeYear={dataPeriodeYear} dataListPeriodeNasional={dataListPeriodeNasional} />
    </>
  );
}

export const dynamic = "force-dynamic";
