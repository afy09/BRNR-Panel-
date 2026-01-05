import React from "react";
import Link from "next/link";
import { ArrowBack } from "@/components/Pengguna/icon/icon";

const GantiNasional = () => {
  return (
    <div className="border rounded-2xl px-7 py-7">
      <Link href="/dashboard/kepengurusan/tambah-nasional">
        <div className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10">
          <ArrowBack />
          Ganti Kepengurusan
        </div>
      </Link>
    </div>
  );
};

export default GantiNasional;
