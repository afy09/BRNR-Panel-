"use client";

import { useState } from "react";
import Image from "next/image";
import { Search } from "../icon/icon";
import AnimationSukses from "../icon/AnimationSukses.json";
import Lottie from "lottie-react";
import Import from "./import";

const TableTambah = ({ dataAnggotaActivate }: { dataAnggotaActivate: any[] }) => {
  const [showPopup, setShowPopup] = useState(false);

  // Function to handle sending activation link
  const handleSendActivationLink = async (id: number) => {
    try {
      const response = await fetch(`/api/kirimlink/create?id=${id}`, {
        method: "POST",
      });

      if (response.ok) {
        setShowPopup(true);
      } else {
        alert("Failed to send activation link. Please try again.");
      }
    } catch (error) {
      console.error("Error sending activation link:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <>
      <div className="flex justify-between mt-10 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label htmlFor="">
            <Search />
          </label>
          <input type="search" className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>

        <Import />
      </div>

      <div className="w-full">
        {dataAnggotaActivate && dataAnggotaActivate.length > 0 ? (
          <table className="w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
              <tr>
                <th className="font-normal p-3">Nama</th>
                <th className="font-normal p-3">Nomor Telepon</th>
                <th className="font-normal p-3">Email</th>
                <th className="font-normal p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataAnggotaActivate.map((member) => (
                <tr key={member.id} className="text-center text-black-2 text-[14px] border">
                  <td className="p-3 uppercase">{member.name}</td>
                  <td className="p-3">{member.phone}</td>
                  <td className="p-3">{member.email}</td>
                  <td className="p-3">
                    <button className={member.isEmailSent === true ? "text-gray-400 cursor-not-allowed" : "text-primary2"} onClick={() => handleSendActivationLink(member.id)} disabled={member.isEmailSent === true}>
                      Kirim Link Aktivasi
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <>
            <div>
              <table className="w-full">
                <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
                  <tr>
                    <th className="font-normal p-3">Nama</th>
                    <th className="font-normal p-3">Nomor Telepon</th>
                    <th className="font-normal p-3">Email</th>
                    <th className="font-normal p-3">Aksi</th>
                  </tr>
                </thead>
              </table>
            </div>
            <div className="flex flex-col">
              <div className="flex justify-center mt-12">
                <Image width={250} height={250} src="/images/logo/datacenterkosong.png" alt="kosong" className="flex justify-center content-center" />
              </div>
              <div>
                <p className="text-[#404040] text-[20px] font-medium text-center">Belum Ada Ringkasan Data Terbaru</p>
                <p className="text-[#9B9B9B] text-[14px] text-center">Data terbaru belum tersedia saat ini</p>
              </div>
            </div>
          </>
        )}
      </div>
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-999999">
          <div className="bg-white p-8 rounded-2xl text-center flex flex-col justify-center  xl:ms-60">
            <div className=" flex justify-center -mt-14">
              <Lottie className="w-60 h-60" animationData={AnimationSukses} loop={false} />
            </div>
            <p className="text-black-2 font-semibold text-lg -mt-12">Berhasil Mengirim Link Aktivasi</p>
            <div className="w-full">
              <button className="mt-4 px-4 py-2 border border-primary2 text-primary2 w-full rounded-xl " onClick={() => window.location.reload()}>
                Lanjut
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TableTambah;
