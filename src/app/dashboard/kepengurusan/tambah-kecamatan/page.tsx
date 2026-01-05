import React from "react";
import { Metadata } from "next";
import TambahEvent from "@/components/Kepengurusan/TambahPengurusNasional/tmbh-kecamatan";
import { fetchDataPosisition } from "@/app/api/kepengurusan/tambahnasional/get/getPosisitionReg";
import { fetchDataSeacrhNasional } from "@/app/api/kepengurusan/tambahnasional/get/getDataSeacrhNasional";
import { fetchDataListKec } from "@/app/api/kepengurusan/kecamatan/getListKec";
import { fetchDataBidang } from "@/app/api/kepengurusan/bidang/getDataBidang";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Kecamatan",
};

export default async function Page({ searchParams }: { searchParams: { search?: string; searchDistricts?: string; periode_id?: string } }) {
  const search = searchParams.search || "";
  const searchDistricts = searchParams.searchDistricts || "";
  const dataBidang = await fetchDataBidang();
  const dataSearchNasional = await fetchDataSeacrhNasional({ search });
  const dataPosition = await fetchDataPosisition();
  const dataListKec = await fetchDataListKec({ searchDistricts });
  const periode_id = searchParams.periode_id ? String(searchParams.periode_id) : ""; // Tangkap periode_id dari query params

  return <TambahEvent dataPosition={dataPosition} dataSearchNasional={dataSearchNasional} dataListKec={dataListKec} periode_id={periode_id} dataBidang={dataBidang} />;
}

export const dynamic = "force-dynamic";
