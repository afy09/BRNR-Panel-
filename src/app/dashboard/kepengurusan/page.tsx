import React from "react";
import Kepengurusan from "@/components/Kepengurusan/page";
import { fetchDataYearPeriode } from "@/app/api/kepengurusan/periode/periode_year/getPeriode";
import SearchNoAnggota from "@/components/Kepengurusan/searchNoAnggota/searchNoAnggota";

export default async function page() {
  const dataPeriodeYear = await fetchDataYearPeriode();
  return (
    <>
      <SearchNoAnggota />
      <Kepengurusan dataPeriodeYear={dataPeriodeYear} />
    </>
  );
}

export const dynamic = "force-dynamic";
