import React from "react";
import ChartPengguna from "./chartPengguna";
import { ArrowDown, ArrowUp } from "./icon/icon";

const CardDataPengguna = ({ dataTotalPenguna }: { dataTotalPenguna: any }) => {
  return (
    <div className="flex gap-4">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-[46%]">
        <div className="text-[14px] font-semibold ">Pengguna Terverifikasi</div>
        <div className="text-[40px] font-medium">{dataTotalPenguna?.Total_user_terverifikasi?.toString()}</div>
        <div className="text-[14px] flex items-center gap-3">
          <div>{dataTotalPenguna?.percentages?.user_terverifikasi?.status === "turun" ? <ArrowDown /> : dataTotalPenguna?.percentages?.user_terverifikasi?.status === "naik" ? <ArrowUp /> : ""}</div>
          <div>{Math.floor(dataTotalPenguna?.percentages?.user_terverifikasi?.percentage) || "0"} % Hari ini</div>
        </div>
      </div>

      {/* DATA 3 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-[47%]">
        <div className="text-[14px] font-semibold ">Pengguna Belum Diverifikasi</div>
        <div className="text-[40px] font-medium">{dataTotalPenguna?.Total_user_belum_terverifikasi}</div>
        <div className="text-[14px] flex items-center gap-3">
          <div>{dataTotalPenguna?.percentages?.user_belum_Diverifikasi?.status === "turun" ? <ArrowDown /> : dataTotalPenguna?.percentages?.user_belum_Diverifikasi?.status === "naik" ? <ArrowUp /> : ""}</div>
          <div> {Math.floor(dataTotalPenguna?.percentages?.user_belum_Diverifikasi?.percentage) || "0"} % Hari ini</div>
        </div>
      </div>

      {/* DATA 4 */}
      <div className=" justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <ChartPengguna dataTotalPenguna={dataTotalPenguna} />
      </div>
    </div>
  );
};

export default CardDataPengguna;
