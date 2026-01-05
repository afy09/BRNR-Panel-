"use client";
import React from "react";
import { ArrowDown, ArrowUp } from "../Pengguna/icon/icon";

const CardDataVidio = ({ dataSummaryVideo }: { dataSummaryVideo: any }) => {
  return (
    <div className="xl:flex justify-between gap-2 xl:gap-3">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Video Unggahan</div>
        <div className="text-[40px] font-medium">{dataSummaryVideo?.total_video || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryVideo?.video_creation?.status === "turun" ? <ArrowDown /> : dataSummaryVideo?.video_creation?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryVideo?.video_creation?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Video yang disuspend</div>
        <div className="text-[40px] font-medium">0</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryVideo?.suspended_videos?.status === "turun" ? <ArrowDown /> : dataSummaryVideo?.suspended_videos?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryVideo?.suspended_videos?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>
    </div>
  );
};

export default CardDataVidio;
