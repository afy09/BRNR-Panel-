import React from "react";
import { fetchDetailListRole } from "@/app/api/dataakun/role/get/getDetailRole";
import DetailRole from "@/components/Akun/Role/detail-role";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { searchPanitia?: string; searchPenyelenggara?: string; userId: string } }) {
  const dataRole = await fetchDetailListRole(params.id);
  return (
    <>
      <DetailRole dataRole={dataRole} />
    </>
  );
}

export const dynamic = "force-dynamic";
