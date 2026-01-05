import React from "react";
import { Metadata } from "next";
import TambahEvent from "@/components/Kepengurusan/TambahPengurusNasional/tmbh-kabupaten";
import { fetchDataPosisition } from "@/app/api/kepengurusan/tambahnasional/get/getPosisitionReg";
import { fetchDataSeacrhNasional } from "@/app/api/kepengurusan/tambahnasional/get/getDataSeacrhNasional";
import { fetchDataListKab } from "@/app/api/kepengurusan/kabupaten/getListKab";
import { fetchDataBidang } from "@/app/api/kepengurusan/bidang/getDataBidang";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Kabupaten",
};

export default async function Page({ searchParams }: { searchParams: { search?: string; searchCities?: string; periode_id?: string } }) {
  const search = searchParams.search || "";
  const searchCities = searchParams.searchCities || "";

  const dataSearchNasional = await fetchDataSeacrhNasional({ search });
  const dataPosition = await fetchDataPosisition();
  const dataBidang = await fetchDataBidang();
  const dataListKab = await fetchDataListKab({ searchCities });
  const periode_id = searchParams.periode_id ? String(searchParams.periode_id) : ""; // Tangkap periode_id dari query params

  return <TambahEvent dataPosition={dataPosition} dataSearchNasional={dataSearchNasional} dataListKab={dataListKab} periode_id={periode_id} dataBidang={dataBidang} />;
}

export const dynamic = "force-dynamic";
