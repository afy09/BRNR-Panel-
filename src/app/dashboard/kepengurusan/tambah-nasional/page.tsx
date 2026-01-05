import React from "react";
import { Metadata } from "next";
import TambahNasional from "@/components/Kepengurusan/TambahPengurusNasional/tmbh-nasional";
import { fetchDataPosisition } from "@/app/api/kepengurusan/tambahnasional/get/getPosisition";
import { fetchDataSeacrhNasional } from "@/app/api/kepengurusan/tambahnasional/get/getDataSeacrhNasional";
import { fetchDataReginonal } from "@/app/api/kepengurusan/regional/getRegional";
import { fetchDataBidang } from "@/app/api/kepengurusan/bidang/getDataBidang";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Nasional",
};

export default async function Page({ searchParams }: { searchParams: { search?: string; periode_id?: string } }) {
  const search = searchParams.search || "";

  const dataSearchNasional = await fetchDataSeacrhNasional({ search });
  const dataPosition = await fetchDataPosisition();
  const dataRegional = await fetchDataReginonal();
  const dataBidang = await fetchDataBidang();
  const periode_id = searchParams.periode_id ? String(searchParams.periode_id) : ""; // Tangkap periode_id dari query params

  // Kirim periode_id ke komponen TambahNasional
  return <TambahNasional dataPosition={dataPosition} dataSearchNasional={dataSearchNasional} periode_id={periode_id} dataRegional={dataRegional} dataBidang={dataBidang} />;
}

export const dynamic = "force-dynamic";
