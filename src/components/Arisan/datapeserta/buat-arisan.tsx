"use client";

import React from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import Link from "next/link";

const BuatArisan = () => {
  return (
    <div className="border rounded-xl px-4 py-2">
      <Link href="/dashboard/arisan/datapeserta">
        <div className="flex gap-3 items-center text-[#252525] text-[20px] font-semibold">
          <ArrowBack /> Buat Arisan
        </div>
      </Link>
    </div>
  );
};

export default BuatArisan;
