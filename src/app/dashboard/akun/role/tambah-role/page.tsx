import React from "react";
import TambahRole from "@/components/Akun/Role/tambah-role";

export default async function page() {
  return (
    <>
      <TambahRole />
    </>
  );
}

export const dynamic = "force-dynamic";
