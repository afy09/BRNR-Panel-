"use client";
import React, { useState } from "react";
import { IconIpwhitelist } from "./icon";
import SwitcherFour from "../Switchers/SwitcherFour";

const Notif = () => {
  return (
    <>
      <div className="border border-[#E9E9E9] rounded-2xl py-4 px-6 flex items-center justify-between mb-6">
        <div className="text-[#1A1A1A] flex gap-4 font-semibold items-center">
          <div>
            <IconIpwhitelist />
          </div>
          <div className="flex flex-col">
            <h5 className="text-[#252525] text-[15px] md:text-[21px]">Email Notifikasi</h5>
            <p className="text-[#6D6D6D] text-[12px] md:text-[17px] font-light">Aktifkan pengaturan untuk notifikasi melalui email</p>
          </div>
        </div>
        {/* Toggle Button */}
        <div className="flex justify-end md:justify-normal">
          <SwitcherFour />
        </div>
      </div>

      <div className="border border-[#E9E9E9] rounded-2xl py-4 px-6 flex items-center justify-between">
        <div className="text-[#1A1A1A] flex gap-4 font-semibold items-center">
          <div>
            <IconIpwhitelist />
          </div>
          <div className="flex flex-col">
            <h5 className="text-[#252525] text-[15px] md:text-[21px]">SMS Notifikasi</h5>
            <p className="text-[#6D6D6D] text-[12px] md:text-[17px] font-light">Aktifkan pengaturan untuk notifikasi melalui SMS</p>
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

export default Notif;
