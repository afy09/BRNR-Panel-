"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import AlertSuccses from "@/components/Succses/alert-succses";

const TambahKoinVideo: React.FC = () => {
  const [name, setname] = useState<string>("");
  const [amount, setamount] = useState<string>("");
  const [price, setprice] = useState<string>("");
  const [status, setstatus] = useState<String>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const isFormValid = name === "" || amount === "" || price === "";

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: String) => {
    setstatus(value);
    setIsDropdownOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {
        name,
        amount: Number(amount),
        price: Number(price),
        status,
      };

      const response = await fetch(`/api/dataKoinVideo/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        const errorResponse = await response.json();

        throw new Error(errorResponse?.error);
      }
      setShowPopup(true);
    } catch (error: any) {
      console.error("Error sending data:", error);
    } finally {
      setIsLoading(false); // Hapus loading state
    }
  };
  return (
    <>
      <section className="px-4 py-4 border rounded-2xl">
        <Link href={"/dashboard/video/koin"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Tambah Koin
          </div>
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          {/* Nama admin & Email */}
          <div className="flex gap-4 ">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Nama Paket</label>
              <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Nama Paket" />
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Jumlah Koin</label>
              <input
                value={amount}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setamount(value);
                  }
                }}
                type="text"
                className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm"
                placeholder="Masukkan Jumlah Koin"
              />
            </div>
          </div>

          {/* jumlah dan status */}
          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Harga Koin</label>
              <input
                value={price}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setprice(value);
                  }
                }}
                type="text"
                className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm"
                placeholder="Masukkan Harga Koin"
              />
            </div>
            <div className="relative w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Pilih Status</label>
              <div className="mb-2 cursor-pointer border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" onClick={toggleDropdown}>
                {status === "AKTIF" ? "Aktif" : status === "TIDAK_AKTIF" ? "Tidak Aktif" : "Pilih Status"}
              </div>
              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white">
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("AKTIF")}>
                    Aktif
                  </div>
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("TIDAK_AKTIF")}>
                    Tidak Aktif
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <div className={`px-5 py-2 rounded-lg ${!isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
              <button type="submit" disabled={isFormValid}>
                {isLoading ? `Menambahkan...` : `Simpan`}
              </button>
            </div>
          </div>
        </form>
      </section>

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TambahKoinVideo;
