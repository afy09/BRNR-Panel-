import React from "react";
import UserAdmin from "@/components/Akun/page";
import { fetchDatListAkunAdmin } from "@/app/api/dataakun/userAdmin/get/getDataListAdmin";
import TableListAkunAdmin from "@/components/Akun/userAdmin/table-list-admin";

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const limit = searchParams.limit;
  const search = searchParams.search;
  const page = searchParams.page;
  const dataListAkunAdmin = await fetchDatListAkunAdmin({ search, page, limit });
  return (
    <div className="border rounded-lg">
      <UserAdmin />
      <TableListAkunAdmin dataListAkunAdmin={dataListAkunAdmin.data} currentPage={dataListAkunAdmin.pagination.currentPage} totalPages={dataListAkunAdmin.pagination.totalPages} />
    </div>
  );
}

export const dynamic = "force-dynamic";
