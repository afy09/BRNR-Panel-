import React from "react";
import Image from "next/image";

const NoDataImage = () => {
  return (
    <div className="flex flex-col  my-10">
      <div className="flex justify-center ">
        <Image width={250} height={250} src={"/images/logo/datacenterkosong.png"} alt="kosong" className="flex justify-center content-center" />
      </div>
      <div>
        <p className="text=[#404040] text-[20px] font-medium text-center">Belum Ada Ringkasan Data Terbaru</p>
        <p className="text=[#9B9B9B] text-[14px] text-center">Data terbaru belum tersedia saat ini</p>
      </div>
    </div>
  );
};

export default NoDataImage;
