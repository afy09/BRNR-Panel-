import React from "react";
import ApproveTable from "@/components/Forum/approveforum/approveforum-table";
import { fetchApproveForum } from "@/app/api/managementforum/approvetableforum/get";

export default async function page({ searchParams }: { searchParams: { category?: string; page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataApproveForum = await fetchApproveForum({ search, page, limit });
  return (
    <div>
      <ApproveTable dataApproveForum={dataApproveForum.data} current_page={dataApproveForum.current_page} total_page={dataApproveForum.total_page} />
    </div>
  );
}

export const dynamic = "force-dynamic";
