import React from "react";
import Regional from "@/components/Kepengurusan/regional";
import { Metadata } from "next";
import { fetchDataReginonal } from "@/app/api/kepengurusan/regional/getRegional";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Regional",
};

export default async function page({ searchParams }: { searchParams: { periode_id?: string } }) {
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;
  const dataRegional = await fetchDataReginonal();
  return (
    <>
      <Regional dataRegional={dataRegional} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
