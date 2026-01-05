"use client";
import React from "react";
import { ArrowBack } from "../Pengguna/icon/icon";
import Link from "next/link";

export default function TambahRole() {
  return (
    <div className="px-4 py-4 border rounded-2xl">
      <Link href={"/dashboard/akun/role"}>
        <div className="flex gap-2 items-center font-semibold text-[24px] text-black-2 mt-2">
          <ArrowBack />
          Tambah Halaman
        </div>
      </Link>
    </div>
  );
}
