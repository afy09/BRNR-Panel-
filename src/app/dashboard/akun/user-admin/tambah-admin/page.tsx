import React from "react";
import TambahAdmin from "@/components/Akun/userAdmin/tambahAdmin";
import { fetchDataListRole } from "@/app/api/dataakun/role/get/getListRole";

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const limit = searchParams.limit;
  const search = searchParams.search;
  const page = searchParams.page;
  const dataListRole = await fetchDataListRole({ search, page, limit });
  return (
    <>
      <TambahAdmin dataListRole={dataListRole} />
    </>
  );
}

export const dynamic = "force-dynamic";
