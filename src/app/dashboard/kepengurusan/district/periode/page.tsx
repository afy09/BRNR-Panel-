import React from "react";
import PeriodeKec from "@/components/Kepengurusan/periode/kecamatan";
import { Metadata } from "next";
import { fetchDataKepengurusan } from "@/app/api/kepengurusan/nasional/getNasional";
import { fetchDataYearPeriode } from "@/app/api/kepengurusan/periode/periode_year/getPeriode";
import { fetchListPeriodeKecamatan } from "@/app/api/kepengurusan/kecamatan/kec_periode/getListPeriodeKec";
import SearchNoAnggota from "@/components/Kepengurusan/searchNoAnggota/searchNoAnggota";
import { fetchDataSearchAnggota } from "@/app/api/kepengurusan/searchanggota/getSearchAnggota";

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
  const dataListPeriodeKac = await fetchListPeriodeKecamatan();
  return (
    <>
      <SearchNoAnggota dataSeacrhAnggota={dataSeacrhAnggota} />
      <PeriodeKec dataNasional={dataNasional.data} currentPage={dataNasional.currentPage} totalPage={dataNasional.totalPage} dataPeriodeYear={dataPeriodeYear} dataListPeriodeKac={dataListPeriodeKac} />
    </>
  );
}

export const dynamic = "force-dynamic";
