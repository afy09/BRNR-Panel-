import React from "react";
import UserAdmin from "@/components/Akun/page";
import RoleBack from "@/components/Akun/Items/role-back";
import { fetchRoleSidebar } from "@/app/api/Sidebar/getRoleSidebar";

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const dataRoleSidebar = await fetchRoleSidebar({ page, limit });
  return (
    <div className="border rounded-lg">
      <UserAdmin />
      <RoleBack dataRoleSidebar={dataRoleSidebar} />
    </div>
  );
}

export const dynamic = "force-dynamic";
