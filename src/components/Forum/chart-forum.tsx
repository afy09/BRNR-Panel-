"use client";

import { useSummaryForum } from "@/app/context/summaryforum/store";
import React from "react";

const CardForum = () => {
  const { dataSummaryForum } = useSummaryForum();
  return (
    <div className="xl:flex justify-between gap-2 xl:gap-3">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full mb-3 xl:mb-0">
        <div className="text-[14px] font-semibold ">Total Forum</div>
        <div className="text-[40px] font-medium">{dataSummaryForum?.totalForum}</div>
        <div className="text-[14px] ">0 %</div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full mb-3 xl:mb-0">
        <div className="text-[14px] font-semibold ">Forum Aktif</div>
        <div className="text-[40px] font-medium">{dataSummaryForum?.forumAktif}</div>
        <div className="text-[14px] ">0 %</div>
      </div>

      {/* DATA 3 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full mb-3 xl:mb-0">
        <div className="text-[14px] font-semibold ">Forum Non Aktif</div>
        <div className="text-[40px] font-medium">{dataSummaryForum?.forumNonAktif}</div>
        <div className="text-[14px] ">0 %</div>
      </div>

      {/* DATA 4 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full mb-3 xl:mb-0">
        <div className="text-[14px] font-semibold ">Menunggu Persetujuan</div>
        <div className="text-[40px] font-medium">{dataSummaryForum?.menungguPersetujuan}</div>
        <div className="text-[14px] ">0 %</div>
      </div>
    </div>
  );
};

export default CardForum;
