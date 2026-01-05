import React from "react";
import { ArrowDown, ArrowUp } from "../Pengguna/icon/icon";

const ChartEventPengguna = ({ dataSummaryPendaftar }: { dataSummaryPendaftar: any }) => {
  return (
    <div className="flex gap-4">
      {/* DATA 1 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Total Pengguna Yang Mendaftar</div>
        <div className="text-[40px] font-medium">{dataSummaryPendaftar?.event_registrants?.total_registrants || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryPendaftar?.event_registrants?.status === "turun" ? <ArrowDown /> : dataSummaryPendaftar?.event_registrants?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryPendaftar?.event_registrants?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>

      {/* DATA 2 */}
      <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
        <div className="text-[14px] font-semibold ">Pengguna Terbaru</div>
        <div className="text-[40px] font-medium">{dataSummaryPendaftar?.event_registrants?.today_count || "0"}</div>
        <div className="text-[14px] flex gap-2 items-center ">
          <span>{dataSummaryPendaftar?.event_registrants?.status === "turun" ? <ArrowDown /> : dataSummaryPendaftar?.event_registrants?.status === "naik" ? <ArrowUp /> : ""}</span>
          <span>{Math.floor(dataSummaryPendaftar?.event_registrants?.percentage) || "0"}</span>% Hari ini
        </div>
      </div>
    </div>
  );
};

export default ChartEventPengguna;
