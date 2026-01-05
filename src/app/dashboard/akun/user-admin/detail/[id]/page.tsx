import React from "react";
import { fetchDetailListAkunAdmin } from "@/app/api/dataakun/userAdmin/get/getDetailListAdmin";
import DetailListAdmin from "@/components/Akun/userAdmin/detailListAdmin";
import { fetchDataListRole } from "@/app/api/dataakun/role/get/getListRole";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { page?: string; limit?: string; search?: string } }) {
  const detailListAdmin = await fetchDetailListAkunAdmin(params.id);
  const limit = searchParams.limit;
  const search = searchParams.search;
  const page = searchParams.page;
  const dataRole = await fetchDataListRole({ search, page, limit });

  return (
    <>
      <DetailListAdmin detailListAdmin={detailListAdmin} dataRole={dataRole} />
    </>
  );
}

export const dynamic = "force-dynamic";
