"use client";
import React from "react";
import ChartPenggunaBaru from "./chartPenggunaBaru";
import { ArrowDown, ArrowUp } from "./icon/icon";

const CardDataPengguna = ({ dataTotalPenguna }: { dataTotalPenguna: any }) => {
  return (
    <div className="flex gap-4 mt-5">
      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Pengguna Baru</div>
        <div className="text-[40px] font-medium">{dataTotalPenguna?.total_registered_users_today}</div>
        <div className="text-[14px] flex items-center gap-3">
          <div>{dataTotalPenguna?.percentages?.new_user_registered?.status === "turun" ? <ArrowDown /> : dataTotalPenguna?.percentages?.new_user_registered?.status === "naik" ? <ArrowUp /> : ""}</div>
          <div> {Math.floor(dataTotalPenguna?.percentages?.new_user_registered?.percentage) || "0"} % Hari ini</div>
        </div>
      </div>

      {/* DATA 4 */}
      <div className=" justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <ChartPenggunaBaru dataTotalPenguna={dataTotalPenguna} />
      </div>
    </div>
  );
};

export default CardDataPengguna;
