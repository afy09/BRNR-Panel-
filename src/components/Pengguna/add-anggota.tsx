"use client";

import React from "react";
import Link from "next/link";

const AddAnggota = () => {
  return (
    <div className="border rounded-3xl p-5 flex items-center gap-5 my-4">
      <div className="flex flex-col">
        <span className="text-black-2 text-[20px] font-medium">Daftarkan Anggota Resmi</span>
        <span className="text-[#1A1A1A] text-[14px] mt-2 ">
          Saat ini, tidak ada forum atau postingan yang memerlukan persetujuan. Anda akan <br /> menerima notifikasi jika ada data yang perlu ditinjau.{" "}
        </span>
      </div>
      <div className="">
        <Link href="/dashboard/pengguna/addmember">
          <button className="bg-primary2 text-white rounded-2xl py-3 px-5 text-sm">Daftarkan</button>
        </Link>
      </div>
    </div>
  );
};

export default AddAnggota;
