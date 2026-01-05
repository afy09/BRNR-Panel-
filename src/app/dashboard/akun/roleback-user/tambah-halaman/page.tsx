import React from "react";
import TambahHalaman from "@/components/Akun/Items/tambah-halaman";

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const limit = searchParams.limit;
  const search = searchParams.search;
  const page = searchParams.page;
  return (
    <>
      <TambahHalaman />
    </>
  );
}

export const dynamic = "force-dynamic";
