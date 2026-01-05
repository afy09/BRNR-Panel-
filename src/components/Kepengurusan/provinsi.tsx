"use client";

import React from "react";
import Link from "next/link";
import { IconPengerus } from "./icons";
import { ArrowBack } from "../Pengguna/icon/icon";

const Provinsi = ({ dataProvinsi, searchParams }: { dataProvinsi: any[]; searchParams: { periode_id?: string } }) => {
  const periode_id = searchParams.periode_id;
  return (
    <section className="border rounded-2xl p-4">
      <div className="flex justify-between px-6 pt-3">
        <div className="flex gap-3 items-center ">
          <Link href={"/dashboard/kepengurusan/province/periode"}>
            <div>
              <ArrowBack />
            </div>
          </Link>
          <div className="text-[20px] text-black-2 font-semibold">DPW</div>
        </div>

        <Link href={`/dashboard/kepengurusan/tambah-provinsi?periode_id=${periode_id}`}>
          <div className="border border-primary2  px-4 py-2 text-primary2 rounded-lg">
            <button>Tambah Kepengurusan</button>
          </div>
        </Link>
      </div>
      <div className="mt-5 flex gap-4 flex-wrap">
        {dataProvinsi.map((provinsi) => {
          // Ekstrak nama setelah angka

          return (
            <Link key={provinsi.id} href={`/dashboard/kepengurusan/province/table-province?periode_id=${periode_id}&province_id=${provinsi.id}`} className="w-[32%]">
              <div className="border rounded-xl py-4 px-3 flex gap-3 items-center mt-3 hover:shadow-lg transition-shadow cursor-pointer">
                <div>
                  <IconPengerus />
                </div>
                <div className="flex flex-col items-center text-start">
                  <div className="text-[#00531F] text-[16px] font-semibold">{provinsi?.name}</div>
                  {/* <div className="text-[12px]">Regional {provinsi?.regional_id}</div> */}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default Provinsi;
