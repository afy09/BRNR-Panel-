import React from "react";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="h-screen bg-white">
      <div className="ms-auto w-full h-full flex justify-center items-center gap-7">
        <div className="text-black-2 font-bold text-6xl">404</div>
        <div className="h-20 w-[1px] bg-gray-500"></div>
        <div className="flex gap-2 items-center">
          <Image src={"/images/logo/logo-perisai-ktad.svg"} alt="404" width={90} height={90} />
          <div className="flex flex-col  text-black-2 ">
            <p className="font-semibold text-lg">Dashboard KTAD BRNR</p> <p>This page could not be found</p>
          </div>
        </div>
      </div>
    </div>
  );
}
