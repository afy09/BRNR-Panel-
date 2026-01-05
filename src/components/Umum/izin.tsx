"use client";
import React, { useState } from "react";
import { IconIpwhitelist } from "./icon";
import SwitcherFour from "../Switchers/SwitcherFour";

const Izin = () => {
  return (
    <>
      <div className="border border-[#E9E9E9] rounded-2xl py-4 px-6 md:flex items-center justify-between mb-6">
        <div className="text-[#1A1A1A] md:flex gap-4 font-semibold items-center">
          <div>
            <IconIpwhitelist />
          </div>
          <div className="flex flex-col mt-2 md:mt-0">
            <h5 className="text-[#252525] text-[15px] md:text-[21px]">Penyimpanan</h5>
            <p className="text-[#6D6D6D] text-[12px] md:text-[17px] font-light">Sistem memerlukan akses ke penyimpanan untuk menyimpan riwayat transaksi dan data penting lainnya</p>
          </div>
        </div>
        {/* Toggle Button */}
        <div className="flex justify-end md:justify-normal">
          <SwitcherFour />
        </div>
      </div>
    </>
  );
};

export default Izin;
