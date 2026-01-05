import React from "react";
import { IconIpwhitelist } from "./icon";

const ipwhitelist = () => {
  return (
    <div className="border border-[#E9E9E9] rounded-2xl py-4 px-6">
      <div className="text-[#1A1A1A] flex gap-4 text-[15px] md:text-[21px] font-semibold items-center mb-3">
        <IconIpwhitelist /> IP Whitelist Perusahaan : 162.158.163.96{" "}
      </div>
      <hr />
      <div className="text-[#646464] text-[15px] md:text-[21px] font-semibold my-3">IP Whitelist</div>
      <p className="text-[12px] md:text-[17px] font-light mb-8">
        Dengan menerapkan IP Whitelist, hanya alamat IP tertentu dari mitra yang diizinkan untuk mengakses sistem atau aplikasi Anda. Ini mencegah akses yang tidak sah dan melindungi data sensitif dari potensi serangan siber
      </p>
    </div>
  );
};

export default ipwhitelist;
