"use client";

import React from "react";
import Lottie from "lottie-react";
import AnimatinSukses from "./animasi-succses-udin.json";

const Coba = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-999999">
      <div className="bg-white p-8 rounded-2xl text-center flex flex-col justify-center">
        <div className=" flex justify-center">
          <Lottie className="w-30 h-30" animationData={AnimatinSukses} loop={false} />
        </div>
        <p className="text-black-2 font-semibold text-lg">Berhasil Mengirim Data Rekening</p>
        <div className="w-full">
          <button className="mt-4 px-4 py-2 border border-primary text-primary w-full rounded-full">Lanjut</button>
        </div>
      </div>
    </div>
  );
};

export default Coba;
