import React from "react";
import Provinsi from "@/components/Kepengurusan/provinsi";
import { Metadata } from "next";
import { fetchDataProvinsi } from "@/app/api/kepengurusan/provinsi/getProvinsi";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Regional",
};

export default async function page({ searchParams }: { searchParams: { periode_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;
  const dataProvinsi = await fetchDataProvinsi();
  return (
    <>
      <Provinsi dataProvinsi={dataProvinsi} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
