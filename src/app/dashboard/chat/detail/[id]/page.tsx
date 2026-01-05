import React from "react";
import { fetchDetailChat } from "@/app/api/datachat/get/getDetailListChat";
import DetailChat from "@/components/ManageChat/detailChat";

export default async function page({ searchParams, params }: { params: { id: number }; searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const detailChat = await fetchDetailChat(params.id, { search, page, limit });

  return (
    <>
      <DetailChat conversation={detailChat.conversation} messages={detailChat.messages} page={detailChat.pagination?.page} totalPages={detailChat.pagination?.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
