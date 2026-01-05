"use client";

import React from "react";
import Link from "next/link";
import { IconPengerus } from "./icons";
import { ArrowBack } from "../Pengguna/icon/icon";

const Regional = ({ dataRegional, searchParams }: { dataRegional: any[]; searchParams: { periode_id?: string } }) => {
  const periode_id = searchParams.periode_id;
  return (
    <section className="border rounded-2xl p-4">
      <div className="flex justify-between px-6 pt-3">
        <div className="flex gap-3 items-center ">
          <Link href={"/dashboard/kepengurusan/regional/periode"}>
            <div>
              <ArrowBack />
            </div>
          </Link>
          <div className="text-[20px] text-black-2 font-semibold">Kepengurusan Regional</div>
        </div>

        <Link href={`/dashboard/kepengurusan/tambah-regional?periode_id=${periode_id}`}>
          <div className="border border-primary2  px-4 py-2 text-primary2 rounded-lg">
            <button className="active:scale-90 active:transition-transform active:duration-100">Tambah Kepengurusan</button>
          </div>
        </Link>
      </div>
      <div className="mt-5 flex gap-4 flex-wrap">
        {dataRegional.map((regional) => {
          // Ekstrak nama setelah angka
          const nameWithoutNumber = regional.name.replace(/^[^\d]*\d+\s*/, "");
          return (
            <Link key={regional.id} href={`/dashboard/kepengurusan/regional/table-regional?periode_id=${periode_id}&regional_id=${regional.id}`} className="w-[32%]">
              <div className="border rounded-xl py-4 px-3 flex gap-3 mt-3 hover:shadow-lg transition-shadow cursor-pointer">
                <div>
                  <IconPengerus />
                </div>
                <div className="flex flex-col text-start">
                  <div className="text-[#00531F] text-[16px] font-semibold">Regional {regional?.id}</div>
                  <div className="text-[12px]">{nameWithoutNumber}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Regional;
