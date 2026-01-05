"use client";
import React, { Component, ErrorInfo, ReactNode } from "react";
import Image from "next/image";
import Lottie from "lottie-react";
import AnimatinEror from "@/components/Pengguna/icon/Animation_Eror.json";

export default function Eror() {
  return (
    <div className="h-screen bg-white">
      <div className="ms-auto w-full h-full flex justify-center items-center gap-7">
        <div className="flex flex-col justify-center items-center mt-25 -me-15">
          <div className="-mb-20">
            <Image src={"/images/logo/logo-perisai-ktad.svg"} alt="Eror" width={80} height={80} />
          </div>
          <Lottie className="w-60 h-60 p-0" animationData={AnimatinEror} loop={true} />
        </div>
        <div className="h-30 w-[1px] bg-gray-500"></div>
        <div className="flex gap-2 items-center">
          <div className="flex flex-col  text-black-2 ">
            <p className="">laman ini sedang dalam</p>
            <p className="font-semibold text-4xl ">PEMELIHARAAN</p>
            <p className="text-sm">mohon maaf atas ketidaknyamanan ini</p>
          </div>
        </div>
      </div>
    </div>
  );
}
