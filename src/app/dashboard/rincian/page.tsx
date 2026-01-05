import TableRinci from "@/components/RincianBrnr/table-rinci";
import React from "react";
import { fetchDataRincian } from "@/app/api/datarincian/get/getDataRinci";
import { fetchDataPwRincian } from "@/app/api/datarincian/get/getPwRincian";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel BRNR | Rincian BRNR",
};

export default async function page() {
  const dataRincian = await fetchDataRincian();
  const dataPwRincian = await fetchDataPwRincian();
  return (
    <>
      <TableRinci dataRincian={dataRincian} dataPwRincian={dataPwRincian} />
    </>
  );
}
