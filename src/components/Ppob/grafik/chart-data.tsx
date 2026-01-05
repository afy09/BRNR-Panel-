"use client";

import { useSummaryPpob } from "@/app/context/summaryppob/store";
import React from "react";
import { ArrowUp } from "@/components/Pengguna/icon/icon";
import { ArrowDown } from "@/components/Pengguna/icon/icon";

const CardDataPengguna = ({ dataSummaryPpob }: { dataSummaryPpob: any }) => {
  const totalPenghasilan = dataSummaryPpob?.data?.total_penghasilan?.persen;
  const isNegative = totalPenghasilan < 0; // Mengecek apakah nilai negatif
  const totalKeuntungan = dataSummaryPpob?.data?.total_keuntungan?.persen;
  const isNegativeTwo = totalPenghasilan < 0; // Mengecek apakah nilai negatif
  return (
    <div className="flex gap-3 w-full">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Pendapatan</div>
        <div className="text-[35px] font-medium">
          <span className="text-[20px]">Rp. </span>
          {dataSummaryPpob?.data?.total_penghasilan?.value.toLocaleString("id-ID")}
        </div>
        <div className="flex items-center text-[14px]">
          {isNegative ? <ArrowDown /> : <ArrowUp />} {/* Menampilkan ikon berdasarkan kondisi */}
          <div className="ml-2">{totalPenghasilan} %</div> {/* Menampilkan nilai total penghasilan */}
        </div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Keuntungan</div>
        <div className="text-[35px] font-medium">
          <span className="text-[20px]">Rp. </span>
          {dataSummaryPpob?.data?.total_keuntungan?.value.toLocaleString("id-ID")}
        </div>
        <div className="flex items-center text-[14px]">
          {isNegativeTwo ? <ArrowDown /> : <ArrowUp />} {/* Menampilkan ikon berdasarkan kondisi */}
          <div className="ml-2">{totalKeuntungan} %</div> {/* Menampilkan nilai total penghasilan */}
        </div>
      </div>
    </div>
  );
};

export default CardDataPengguna;
