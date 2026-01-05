import React from "react";
import { Metadata } from "next";
import TambahEvent from "@/components/Kepengurusan/TambahPengurusNasional/tmbh-provinsi";
import { fetchDataPosisition } from "@/app/api/kepengurusan/tambahnasional/get/getPosisitionReg";
import { fetchDataSeacrhNasional } from "@/app/api/kepengurusan/tambahnasional/get/getDataSeacrhNasional";
import { fetchDataProvinsi } from "@/app/api/kepengurusan/provinsi/getProvinsi";
import { fetchDataBidang } from "@/app/api/kepengurusan/bidang/getDataBidang";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Provinsi",
};

export default async function Page({ searchParams }: { searchParams: { search?: string; periode_id?: string } }) {
  const search = searchParams.search || "";
  const dataSearchNasional = await fetchDataSeacrhNasional({ search });
  const dataPosition = await fetchDataPosisition();
  const dataProvinsi = await fetchDataProvinsi();
  const dataBidang = await fetchDataBidang();
  const periode_id = searchParams.periode_id ? String(searchParams.periode_id) : ""; // Tangkap periode_id dari query params
  return <TambahEvent dataPosition={dataPosition} dataSearchNasional={dataSearchNasional} dataProvinsi={dataProvinsi} periode_id={periode_id} dataBidang={dataBidang} />;
}

export const dynamic = "force-dynamic";
