"use-client";
import React from "react";
import { ArrowDown, ArrowUp } from "@/components/Pengguna/icon/icon";

const CardDataStats = ({ dataSummaryBeranda }: { dataSummaryBeranda: any }) => {
  return (
    <div className="xl:flex justify-between gap-2 xl:gap-3">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Pengguna</div>
        <div className="text-[40px] font-medium">{dataSummaryBeranda?.user_registration?.total_user || "0"}</div>
        {/* <div className="text-[40px] font-medium">111647</div> */}
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryBeranda?.user_registration?.status === "turun" ? <ArrowDown /> : dataSummaryBeranda?.user_registration?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryBeranda?.user_registration?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Forum</div>
        <div className="text-[40px] font-medium">{dataSummaryBeranda?.forum_creation?.total_forum || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryBeranda?.forum_creation?.status === "turun" ? <ArrowDown /> : dataSummaryBeranda?.forum_creation?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryBeranda?.forum_creation?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>

      {/* DATA 3 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Video</div>
        <div className="text-[40px] font-medium">{dataSummaryBeranda?.video_creation?.total_video || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryBeranda?.video_creation?.status === "turun" ? <ArrowDown /> : dataSummaryBeranda?.video_creation?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryBeranda?.video_creation?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>

      {/* DATA 4 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Event</div>
        <div className="text-[40px] font-medium">{dataSummaryBeranda?.event_creation?.total_event || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryBeranda?.event_creation?.status === "turun" ? <ArrowDown /> : dataSummaryBeranda?.event_creation?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryBeranda?.event_creation?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>
    </div>
  );
};

export default CardDataStats;
