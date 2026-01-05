"use client";
import { ArrowDown, ArrowUp } from "@/components/Pengguna/icon/icon";
import Link from "next/link";
import React from "react";

const CardLiveVideo = ({ dataSummaryLive }: { dataSummaryLive: any }) => {
  return (
    <>
      <div className="xl:flex justify-between gap-2 xl:gap-3">
        {/* DATA 1 */}
        <div className="flex flex-col gap-10 justify-between text-black-2 border rounded-3xl  p-4 w-full">
          <div className="text-[14px] font-semibold ">Daftar Live Video Aktif</div>
          <div className="text-[40px] font-medium">{dataSummaryLive?.live_videos?.today_count || "0"}</div>
          <div className="text-[14px] flex gap-2 items-center ">
            <span>{dataSummaryLive?.live_videos?.status === "turun" ? <ArrowDown /> : dataSummaryLive?.live_videos?.status === "naik" ? <ArrowUp /> : ""}</span>
            <span>{Math.floor(dataSummaryLive?.live_videos?.percentage) || "0"}</span>% Hari ini
          </div>
        </div>
      </div>

      <div className="flex gap-12 items-center text-black-2 border rounded-3xl  p-4 w-full mt-7">
        <div className="flex flex-col gap-2">
          <p className="text-[#1A1A1A] text-[20px]  font-semibold">Pengaturan Gift Koin</p>
          <p className="text-[#1A1A1A] text-sm font-light">
            Kelola jenis gift yang tersedia di platform BRNR untuk live video. <br /> Anda dapat menambahkan, mengedit, atau menghapus gift sesuai kebutuhan.
          </p>
        </div>

        <Link href={"/dashboard/vidio/livevideo"}>
          <div className="bg-primary2 text-white rounded-xl px-4 py-3">Lihat Lebih Detail</div>
        </Link>
      </div>
    </>
  );
};

export default CardLiveVideo;
