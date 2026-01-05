import React from "react";
import PeriodeProvinsi from "@/components/Kepengurusan/periode/provinsi";
import { Metadata } from "next";
import { fetchDataKepengurusan } from "@/app/api/kepengurusan/nasional/getNasional";
import { fetchDataYearPeriode } from "@/app/api/kepengurusan/periode/periode_year/getPeriode";
import { fetchListPeriodeProvinsi } from "@/app/api/kepengurusan/provinsi/provinsi_periode/getListPeriodeProvinsi";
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
  const dataListPeriodeProvinsi = await fetchListPeriodeProvinsi();
  return (
    <>
      <SearchNoAnggota dataSeacrhAnggota={dataSeacrhAnggota} />
      <PeriodeProvinsi dataNasional={dataNasional.data} currentPage={dataNasional.currentPage} totalPage={dataNasional.totalPage} dataPeriodeYear={dataPeriodeYear} dataListPeriodeProvinsi={dataListPeriodeProvinsi} />
    </>
  );
}

export const dynamic = "force-dynamic";
