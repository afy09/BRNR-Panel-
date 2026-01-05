"use-client";
import React, { useState } from "react";
import { IconIpwhitelist } from "./icon";

const AccsesKey = () => {
  const [showPopup, setShowPopup] = useState(false);
  return (
    <>
      <div className="border border-[#E9E9E9] rounded-2xl py-4 px-6">
        <div className="text-[#1A1A1A] flex gap-4 text-[15px] md:text-[21px] font-semibold items-start mb-3">
          <IconIpwhitelist />
          <div className="flex flex-col gap-2">
            <h1 className="text-[21px] text-[#646464]">Accses Key</h1>{" "}
            <p className="text-sm font-light">
              Access key ini berfungsi sebagai penghubung antara merchant dan server UDIN untuk memverifikasi transaksi <br /> pembayaran yang dilakukan melalui aplikasi atau situs web
            </p>
          </div>
        </div>
        <hr />
        <div className="mt-4 flex flex-col gap-3">
          <div className="text-base text-[#1A1A1A] flex gap-5">
            <p className="font-semibold w-40">Accses Key Bisnis</p> <span>:</span> <span className="text-[#646464]">eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9</span>
          </div>

          <div className="text-base text-[#1A1A1A] flex gap-5">
            <p className="font-semibold w-40">Nama Proyek</p> <span>:</span> <span className="uppercase text-[#646464]">KETAN SUSu</span>
          </div>

          <div className="text-base text-[#1A1A1A] flex gap-5">
            <p className="font-semibold w-40">ID Proyek</p> <span>:</span> <span className="text-[#646464]">6d18e7b8f75254693b14e4</span>
          </div>

          <div className="flex justify-end">
            <button onClick={() => setShowPopup(true)} className="text-[14px] py-2 px-9 bg-primary text-white rounded-full">
              Buka accses key
            </button>
          </div>
        </div>
      </div>

      {showPopup && (
        <div className="fixed inset-0 bg-black-2 bg-opacity-80 flex items-center justify-center z-999999">
          <div className="bg-white p-13 rounded-2xl text-center flex flex-col justify-center ms-64">
            <p className="text-[#181818] font-semibold text-[20px] mb-2">Masukkan Kata Sandi</p>
            <p className="text-[#646464] text-sm">
              Untuk membuka access key diperlukan untuk <br />
              memasukkan Kata Sandi terlebih dahulu
            </p>
            <form>
              <div className="flex flex-col mt-6 mb-4">
                <label className="mb-2 text-start">
                  Kata Sandi <span className="text-red-600">*</span>
                </label>
                <input type="password" className="p-3 bg-[#FBFBFB] text-[#B7B7B7] outline-none rounded-xl" placeholder="Masukkan Kata Sandi" />
              </div>

              <div className="flex gap-2 mt-7">
                <div className="w-[124px]">
                  <button className="mt-4 px-4 py-2 border border-primary text-primary w-full rounded-full " onClick={() => setShowPopup(false)}>
                    Batal
                  </button>
                </div>

                <div className="w-[350px]">
                  <button className="mt-4 px-13 py-2 bg-primary text-white w-full rounded-full " onClick={() => setShowPopup(false)}>
                    Buka
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default AccsesKey;
