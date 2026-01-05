"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import AlertSuccses from "@/components/Succses/alert-succses";

const TambahMaintenance: React.FC = () => {
  const [name, setname] = useState<string>("");
  const [startTime, setstartTime] = useState<string>("");
  const [endTime, setendTime] = useState<string>("");
  const [description, setdescription] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  // status
  const [status, setstatus] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isFormValid = name === "" || startTime === "" || endTime === "" || description === "" || status === "";

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: string) => {
    setstatus(value);
    setIsDropdownOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {
        judul_maintenance: name,
        startTime,
        endTime,
        description,
        status: status,
      };

      const response = await fetch(`/api/datamaintenance/create`, {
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
        <Link href={"/dashboard/maintenance"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Tambah Maintenance
          </div>
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Judul Maintenance</label>
              <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Judul Maintenance" />
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Status Maintenance</label>
              <div className="relative">
                <div className="px-4 py-3 border rounded-xl w-full cursor-pointer" onClick={toggleDropdown}>
                  {status === "Aktif" ? "Aktif" : status === "Tidak Aktif" ? "Tidak Aktif" : "Pilih Status"}
                </div>
                {isDropdownOpen && (
                  <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white">
                    <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("Aktif")}>
                      Aktif
                    </div>
                    <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("Tidak Aktif")}>
                      Tidak Aktif
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Tanggal & Waktu Mulai</label>
              <input value={startTime} onChange={(e) => setstartTime(e.target.value)} type="datetime-local" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Tanggal & Waktu Mulai" />
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Tanggal & Waktu Selesai</label>
              <input value={endTime} onChange={(e) => setendTime(e.target.value)} type="datetime-local" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Tanggal & Waktu Selesai" />
            </div>
          </div>

          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Deskripsi</label>
              <textarea value={description} onChange={(e) => setdescription(e.target.value)} rows={4} className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Deskripsi" />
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

export default TambahMaintenance;
