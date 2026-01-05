"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack } from "../icon/icon";
import AnimationSend from "../icon/AnimationSend.json";
import Lottie from "lottie-react";
import AlertSuccses from "@/components/Succses/alert-succses";

const Tambah = () => {
  const [name, setname] = useState("");
  const [phone, setphone] = useState("");
  const [email, setemail] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%]+@[a-zA-Z0-9.]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^08[1-9]\d{7,12}$/;

  const isEmailValid = emailRegex.test(email);
  const isPhoneValid = phoneRegex.test(phone);

  const isButtonDisabled = name === "" || !isEmailValid || !isPhoneValid;

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setemail(e.target.value);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Ganti awalan yang bukan "08" dengan "08"
    if (!value.startsWith("08")) {
      value = "08" + value.replace(/^[^0-9]+/, "").replace(/^08*/, "");
    }

    // Pastikan hanya angka yang diizinkan
    value = value.replace(/[^0-9]/g, "");

    setphone(value); // Simpan nilai input yang telah diformat
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Membuat objek FormData
      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("email", email);

      // Mengirim FormData ke backend
      const response = await fetch(`/api/dataactivateanggota/create`, {
        method: "POST",
        body: formData,
      });
      if (response.ok) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error saat mengirim data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="border rounded-3xl p-5 ">
        <div className="flex gap-2 items-center">
          <div className="">
            <Link href="/dashboard/pengguna">
              <ArrowBack />
            </Link>
          </div>

          <div className="text-black-2 text-[20px] font-medium">Daftarkan Anggota Resmi</div>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-between gap-4 mt-10 text-[#222831]">
            <div className="w-full flex flex-col gap-1 text-sm">
              <label className="  font-medium ">Nama</label>
              <input type="text" className="p-3 bg-[#F3F4F89E] rounded-2xl outline-none placeholder:text-[#D9D9D9] placeholder:capitalize uppercase" placeholder="Masukkan Nama" value={name} onChange={(e) => setname(e.target.value)} />
            </div>

            <div className="w-full flex flex-col gap-1 text-sm ">
              <label className=" font-medium ">Nomor Telepon</label>
              <input
                type="text"
                className={`p-3 bg-[#F3F4F89E] rounded-2xl outline-none placeholder:text-[#D9D9D9] ${!isPhoneValid && phone ? "border border-red-500 " : ""}`}
                placeholder="Masukkan No Telepon"
                value={phone}
                onChange={handlePhoneChange}
                maxLength={15}
              />
            </div>

            <div className="w-full flex flex-col gap-1 text-sm">
              <label className="  font-medium ">Email</label>
              <input
                type="email"
                className={`p-3 bg-[#F3F4F89E] rounded-2xl outline-none placeholder:text-[#D9D9D9] ${!isEmailValid && email ? "border border-red-500" : ""}`}
                placeholder="Masukkan Email"
                value={email}
                onChange={handleEmailChange}
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 mt-10 text-sm">
            <div>
              <button
                type="button"
                className={` rounded-[14px] py-3 px-8 ${isButtonDisabled ? "bg-slate-100 text-gray-200 cursor-not-allowed" : "hover:opacity-80 border border-primary2 text-primary2"}`}
                onClick={() => {
                  setname("");
                  setphone("");
                  setemail("");
                }}
                disabled={isButtonDisabled}>
                Batal
              </button>
            </div>

            <div>
              <button type="submit" className={`bg-primary2 text-white py-3 px-8 rounded-[14px] ${isButtonDisabled ? "bg-slate-100 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`} disabled={isButtonDisabled}>
                {isLoading ? <Lottie className="w-5 h-5" animationData={AnimationSend} loop={true} /> : `Daftarkan`}
              </button>
            </div>
          </div>
        </form>
      </section>
      {showPopup && <AlertSuccses />}
    </>
  );
};

export default Tambah;
