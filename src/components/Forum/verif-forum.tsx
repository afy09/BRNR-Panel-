import React from "react";
import Link from "next/link";

export default function ValidForum() {
  return (
    <div className="border rounded-3xl p-5 flex items-center gap-5 my-4">
      <div className="flex flex-col">
        <span className="text-black-2 text-[20px] font-medium">Data Forum Belum Disetujui</span>
        <span className="text-[#1A1A1A] text-[14px] ">
          Anda memiliki forum atau postingan yang belum disetujui. Silakan tinjau data tersebut <br /> sebelum dipublikasikan.{" "}
        </span>
      </div>
      <Link href="/dashboard/forum/approveforum">
        <div className="">
          <button className="bg-primary2 text-white rounded-2xl py-3 px-5 text-sm">Lihat Data</button>
        </div>
      </Link>
    </div>
  );
}
