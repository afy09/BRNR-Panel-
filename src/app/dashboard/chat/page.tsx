import React from "react";
import { Metadata } from "next";
import TableChat from "@/components/ManageChat/table-chat";
import { fetchDataListChat } from "@/app/api/datachat/get/getListChat";

export const metadata: Metadata = {
  title: "Panel BRNR | Merchandise",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const dataChat = await fetchDataListChat({ search, page, limit });
  return (
    <>
      <TableChat dataChat={dataChat.data} page={dataChat.pagination?.page} totalPages={dataChat.pagination?.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
