import React from "react";
import { Metadata } from "next";
import TambahEvent from "@/components/Kepengurusan/TambahPengurusNasional/tmbh-kelurahan";
import { fetchDataPosisition } from "@/app/api/kepengurusan/tambahnasional/get/getPosisitionReg";
import { fetchDataSeacrhNasional } from "@/app/api/kepengurusan/tambahnasional/get/getDataSeacrhNasional";
import { fetchDataListKel } from "@/app/api/kepengurusan/kelurahan/getListKel";
import { fetchDataBidang } from "@/app/api/kepengurusan/bidang/getDataBidang";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Kecamatan",
};

export default async function Page({ searchParams }: { searchParams: { search?: string; searchVillages?: string; periode_id?: string } }) {
  const search = searchParams.search || "";
  const searchVillages = searchParams.searchVillages || "";
  const dataBidang = await fetchDataBidang();
  const dataSearchNasional = await fetchDataSeacrhNasional({ search });
  const dataPosition = await fetchDataPosisition();
  const dataListKel = await fetchDataListKel({ searchVillages });
  const periode_id = searchParams.periode_id ? String(searchParams.periode_id) : ""; // Tangkap periode_id dari query params

  return <TambahEvent dataPosition={dataPosition} dataSearchNasional={dataSearchNasional} dataListKel={dataListKel} periode_id={periode_id} dataBidang={dataBidang} />;
}

export const dynamic = "force-dynamic";
