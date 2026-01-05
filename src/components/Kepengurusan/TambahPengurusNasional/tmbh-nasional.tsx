"use client";

import React, { useState, useEffect } from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import Link from "next/link";
import { DataSeacrhNasional, DataPosisition, DataRegional, DataBidang } from "@/models/DataKepengurusan";
import { useRouter } from "next/navigation";
import AlertSuccses from "@/components/Succses/alert-succses";

interface PageForumProps {
  dataPosition: DataPosisition[];
  dataSearchNasional: DataSeacrhNasional[];
  dataRegional: DataRegional[];
  dataBidang: DataBidang[];
  periode_id: string;
}

const TambahEvent: React.FC<PageForumProps> = ({ dataPosition, dataSearchNasional, dataRegional, dataBidang, periode_id }) => {
  const [tingkat_kepengurusan_id, settingkat_kepengurusan_id] = useState<number>(1);
  const [specific_position_id, setspecific_position_id] = useState<string>("-");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [position_id, setposition_id] = useState<number>(0);
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false); // Dropdown untuk Nama
  const [selectedUser, setSelectedUser] = useState<any>(null); // Data user yang dipilih
  const [isOpen, setIsOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [dropdownOpenRegional, setDropdownOpenRegional] = useState(false);
  const [regional_id, setregional_id] = useState<number>(0);
  const [bidang_id, setbidang_id] = useState<number>(0);
  const [dropdownOpenBidang, setDropdownOpenBidang] = useState(false);
  const cleanedMessage = errorMessage.replace("Internal Server Error :", "").trim();

  // Function to toggle the dropdown
  const toggleDropdown = () => setIsOpen(!isOpen);

  // Function to handle year selection

  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const router = useRouter();
  const [searchName, setsearchName] = useState(""); // State untuk pencarian

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Fungsi debounce untuk mengurangi jumlah request
  const debounce = (func: (...args: any[]) => void, delay: number) => {
    let timeout: NodeJS.Timeout;
    return (...args: any[]) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        func(...args);
      }, delay);
    };
  };

  // Fungsi untuk memperbarui query params
  const updateSearchParams = (query: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    if (query) {
      urlParams.set("search", query);
    } else {
      urlParams.delete("search");
    }
    router.push(`?${urlParams.toString()}`);
  };

  // Debounce updateSearchParams agar tidak langsung dipanggil
  const handleDebouncedSearch = debounce(updateSearchParams, 300);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchName(e.target.value);
    handleDebouncedSearch(e.target.value);
  };

  const isFormValid = tingkat_kepengurusan_id && position_id && selectedUser?.id;

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {
        tingkat_kepengurusan_id,
        position_id,
        user_id: selectedUser?.id,
        specific_position_id,
        periode_id: Number(periode_id),
        NIK: selectedUser?.ktp,
      };

      if (regional_id) {
        dataToSend.supervisi_id = regional_id;
      }
      if (bidang_id) {
        dataToSend.bidang_id = bidang_id;
      }

      const response = await fetch(`/api/kepengurusan/tambahnasional/get/create`, {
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
      setErrorMessage(error.message || "Terjadi kesalahan.");
      scrollToTop();
    } finally {
      setIsLoading(false); // Hapus loading state
    }
  };

  return (
    <>
      {errorMessage && <div className="text-red-500 mb-4 bg-red-100 px-3 py-2 rounded-lg text-center">{cleanedMessage}</div>}
      <div className="border rounded-2xl px-7 py-7 ">
        <div className="flex justify-between">
          <Link href={`/dashboard/kepengurusan/nasional${periode_id ? `?periode_id=${periode_id}` : ""}`}>
            <div className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10">
              <ArrowBack />
              Tambah Kepengurusan
            </div>
          </Link>
        </div>

        <form className={`text-sm mt-5 `} onSubmit={handleSubmit}>
          {/* Tingkat Kepengurusan & Nama Lengkap*/}
          <div className="flex gap-5 mb-7">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Tingkat Kepengurusan</label>
              <input type="text" className="bg-bgInput p-3 rounded-2xl placeholder:text-black-2 outline-none" placeholder="DPP" readOnly onChange={(e) => settingkat_kepengurusan_id(Number(e.target.value))} />
            </div>

            <div className="relative flex flex-col w-full capitalize">
              <label className="text-black-2 font-medium mb-2">Nama Lengkap / Nomor Anggota</label>
              <div className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center" onClick={() => setNameDropdownOpen(!nameDropdownOpen)}>
                <span>{selectedUser?.name || "Pilih Nama / Nomor Anggota"}</span>
              </div>

              {nameDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md z-10">
                  <input type="search" className="w-full p-2 border-b outline-none" placeholder="Cari Nama / Cari Nomor Anggota" value={searchName} onChange={handleSearch} />
                  <ul className="max-h-60 overflow-y-auto">
                    {dataSearchNasional.map((user, index) => (
                      <li
                        key={user.id}
                        onClick={() => {
                          setSelectedUser(user);
                          setNameDropdownOpen(false);
                        }}
                        className={`p-4 cursor-pointer hover:bg-gray-300 flex gap-4 ${index % 2 === 0 ? "bg-gray-200" : "bg-white"}`}>
                        {user.name} / {user.membershipNumber}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Jabatan, Tugas, NIK */}
          <div className="flex gap-5 mb-3">
            <div className="relative w-full">
              <div className="text-black-2 font-medium mb-2">Jabatan</div>
              <div
                className={`mb-4 bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center  ${errorMessage ? "border border-red-500 text-red-500" : ""}`}
                onClick={() => setDropdownOpen(!dropdownOpen)}>
                <span className="w-[220px] truncate">{position_id ? dataPosition.find((dataPosition: any) => dataPosition?.id === position_id)?.position_name || "Pilih Jabatan" : "Pilih Jabatan"}</span>
              </div>

              {dropdownOpen && (
                <ul className="absolute top-full left-0 mt-2 w-full  bg-white border border-gray-300 rounded shadow-md max-h-90 overflow-y-auto z-10">
                  {dataPosition.map((dataPosition: any, index: any) => (
                    <li
                      key={dataPosition?.id}
                      onClick={() => {
                        setposition_id(dataPosition?.id); // Set nilai ID jabatan yang dipilih
                        setDropdownOpen(false); // Tutup dropdown setelah memilih
                        setErrorMessage("");
                        setregional_id(0);
                        setbidang_id(0);
                      }}
                      className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                      {dataPosition.position_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">NIK</label>
              <input type="text" className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan NIK" maxLength={16} value={selectedUser?.ktp} readOnly />
            </div>
          </div>

          {/* OPSIONAL REGIONAL  */}
          {position_id === 2 && (
            <div className="relative w-full">
              <div className="text-black-2 font-medium mb-2">Wilayah Kerja</div>
              <div className="mb-4 bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center" onClick={() => setDropdownOpenRegional(!dropdownOpenRegional)}>
                <span className="w-[220px] truncate">{regional_id ? dataRegional.find((dataRegional: any) => dataRegional?.id === regional_id)?.name || "Pilih Regional" : "Pilih Regional"}</span>
              </div>

              {dropdownOpenRegional && (
                <ul className="absolute top-full left-0 mt-2 w-full  bg-white border border-gray-300 rounded shadow-md max-h-90 overflow-y-auto z-10">
                  {dataRegional.map((dataRegional: any, index: any) => (
                    <li
                      key={dataRegional?.id}
                      onClick={() => {
                        setregional_id(dataRegional?.id); // Set nilai ID jabatan yang dipilih
                        setDropdownOpenRegional(false); // Tutup dropdown setelah memilih
                      }}
                      className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                      {dataRegional.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* OPSIONAL BIDANG  */}
          {position_id === 13 && (
            <div className="relative w-full">
              <div className="text-black-2 font-medium mb-2">Pilih Bidang</div>
              <div className="mb-4 bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center" onClick={() => setDropdownOpenBidang(!dropdownOpenBidang)}>
                <span className="w-[220px] truncate">{bidang_id ? dataBidang.find((dataBidang: any) => dataBidang?.id === bidang_id)?.name || "Pilih Bidang" : "Pilih Bidang"}</span>
              </div>

              {dropdownOpenBidang && (
                <ul className="absolute top-full left-0 mt-2 w-full  bg-white border border-gray-300 rounded shadow-md max-h-90 overflow-y-auto z-10">
                  {dataBidang.map((dataBidang: any, index: any) => (
                    <li
                      key={dataBidang?.id}
                      onClick={() => {
                        setbidang_id(dataBidang?.id); // Set nilai ID jabatan yang dipilih
                        setDropdownOpenBidang(false); // Tutup dropdown setelah memilih
                      }}
                      className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                      {dataBidang.name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* No tlpn & Email */}
          <div className="flex gap-5 mb-7">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Nomor Telepon</label>
              <input type="text" className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan No Telepon" value={selectedUser?.phone || ""} readOnly />
            </div>

            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Email</label>
              <input type="text" className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan Email" value={selectedUser?.email || ""} readOnly />
            </div>
          </div>

          {/* Tupoksi */}
          <div className="flex flex-col w-full">
            <label className="text-black-2 font-medium mb-2">Tupoksi</label>
            <textarea
              rows={4}
              className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none"
              placeholder="Masukkan Tupoksi"
              value={specific_position_id}
              onChange={(e) => setspecific_position_id(e.target.value)} // Nilai tetap dalam bentuk string
            />
          </div>

          {/* Alamat */}
          <div className="flex flex-col w-full">
            <label className="text-black-2 font-medium mb-2">Alamat Daerah</label>
            <textarea rows={4} className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan Alamat" value={selectedUser?.full_address || ""} readOnly />
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <div className={`px-6 py-3 rounded-lg ${isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
              <button type="submit" disabled={!isFormValid}>
                {isLoading ? `Menambahkan` : `Simpan`}
              </button>
            </div>
          </div>
        </form>
      </div>

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TambahEvent;
