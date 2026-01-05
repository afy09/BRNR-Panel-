import React from "react";
import Nasional from "@/components/Kepengurusan/nasional";
import { Metadata } from "next";
import { fetchDataKepengurusan } from "@/app/api/kepengurusan/nasional/getNasional";

export const metadata: Metadata = {
  title: "Panel BRNR | Kepengurusan Nasional",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string; periode_id?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search || "";
  const periode_id = searchParams.periode_id ? parseInt(searchParams.periode_id) : undefined;

  const dataNasional = await fetchDataKepengurusan({ page, limit, search, periode_id });
  return (
    <>
      <Nasional dataNasional={dataNasional.data} currentPage={dataNasional.currentPage} totalPage={dataNasional.totalPage} searchParams={searchParams} />
    </>
  );
}

export const dynamic = "force-dynamic";
