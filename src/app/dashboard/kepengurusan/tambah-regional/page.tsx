import React from "react";
import { Metadata } from "next";
import TambahEvent from "@/components/Kepengurusan/TambahPengurusNasional/tmbh-regional";
import { fetchDataPosisition } from "@/app/api/kepengurusan/tambahnasional/get/getPosisitionReg";
import { fetchDataSeacrhNasional } from "@/app/api/kepengurusan/tambahnasional/get/getDataSeacrhNasional";
import { fetchDataReginonal } from "@/app/api/kepengurusan/regional/getRegional";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Regional",
};

export default async function Page({ searchParams }: { searchParams: { search?: string; periode_id?: string } }) {
  const search = searchParams.search || "";

  const dataSearchNasional = await fetchDataSeacrhNasional({ search });
  const dataPosition = await fetchDataPosisition();
  const dataRegional = await fetchDataReginonal();
  const periode_id = searchParams.periode_id ? String(searchParams.periode_id) : ""; // Tangkap periode_id dari query params

  return <TambahEvent dataPosition={dataPosition} dataSearchNasional={dataSearchNasional} dataRegional={dataRegional} periode_id={periode_id} />;
}

export const dynamic = "force-dynamic";
