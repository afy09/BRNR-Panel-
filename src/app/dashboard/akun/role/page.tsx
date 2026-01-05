import React from "react";
import UserAdmin from "@/components/Akun/page";
import TableListRole from "@/components/Akun/Role/table-role";
import { fetchDataListRole } from "@/app/api/dataakun/role/get/getListRole";

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const limit = searchParams.limit;
  const search = searchParams.search;
  const page = searchParams.page;
  const dataListRole = await fetchDataListRole({ search, page, limit });
  return (
    <div className=" border rounded-lg">
      <UserAdmin />
      <TableListRole dataListRole={dataListRole} />
    </div>
  );
}

export const dynamic = "force-dynamic";
