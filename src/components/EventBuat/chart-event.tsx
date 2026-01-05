"use client";
import React from "react";
import { ArrowDown, ArrowUp } from "@/components/Pengguna/icon/icon";

const ChartEvent = ({ dataSummaryEvents }: { dataSummaryEvents: any }) => {
  return (
    <div className="flex gap-4">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Event</div>
        <div className="text-[40px] font-medium">{dataSummaryEvents?.total_events || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryEvents?.event_creation?.status === "turun" ? <ArrowDown /> : dataSummaryEvents?.event_creation?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryEvents?.event_creation?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Event Terbaru</div>
        <div className="text-[40px] font-medium">{dataSummaryEvents?.event_creation?.today_count || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryEvents?.event_creation?.status === "turun" ? <ArrowDown /> : dataSummaryEvents?.event_creation?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryEvents?.event_creation?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>
    </div>
  );
};

export default ChartEvent;
