"use client";

import React, { useState } from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import Link from "next/link";
import { DataSeacrhNasional, DataPosisition, DataDetailKec, DataDetailKel, DataBidang } from "@/models/DataKepengurusan";
import { useRouter } from "next/navigation";
import AlertSuccses from "@/components/Succses/alert-succses";

interface PageForumProps {
  dataPosition: DataPosisition[];
  dataSearchNasional: DataSeacrhNasional[];
  dataBidang: DataBidang[];
  dataListKel: DataDetailKel[];
  periode_id: string;
}

const TambahEvent: React.FC<PageForumProps> = ({ dataPosition, dataSearchNasional, dataListKel, periode_id, dataBidang }) => {
  const [tingkat_kepengurusan_id, settingkat_kepengurusan_id] = useState<number>(6);
  const [NIK, setNIK] = useState<string>("");
  const [specific_position_id, setspecific_position_id] = useState<string>("-");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownOpenRegional, setDropdownOpenRegional] = useState(false);
  const [position_id, setposition_id] = useState<number>(0);
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false); // Dropdown untuk Nama
  const [bidang_id, setbidang_id] = useState<number>(0);
  const [dropdownOpenBidang, setDropdownOpenBidang] = useState(false);
  const [village_id, setvillage_id] = useState<any>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null); // Data user yang dipilih
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const router = useRouter();
  const [searchName, setsearchName] = useState(""); // State untuk pencarian
  const [searchDistricts, setsearchDistricts] = useState(""); // State untuk pencarian
  const [errorMessage, setErrorMessage] = useState<string>("");
  const cleanedMessage = errorMessage.replace("Internal Server Error :", "").trim();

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

  const updateSearchParamsKec = (query: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    if (query) {
      urlParams.set("searchVillages", query);
    } else {
      urlParams.delete("searchVillages");
    }
    router.push(`?${urlParams.toString()}`);
  };

  // Debounce updateSearchParams agar tidak langsung dipanggil
  const handleDebouncedSearch = debounce(updateSearchParams, 300);
  const handleDebouncedSearchKec = debounce(updateSearchParamsKec, 300);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchName(e.target.value);
    handleDebouncedSearch(e.target.value);
  };

  const handleSearchKec = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchDistricts(e.target.value);
    handleDebouncedSearchKec(e.target.value);
  };

  const isFormValid = tingkat_kepengurusan_id && village_id && position_id && selectedUser?.id && specific_position_id.trim();

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const villageIdAsNumber = Number(village_id);

      if (isNaN(villageIdAsNumber)) {
        throw new Error("Village ID harus berupa angka.");
      }
      const dataToSend: any = {
        tingkat_kepengurusan_id: tingkat_kepengurusan_id,
        position_id: position_id,
        village_id: villageIdAsNumber,
        user_id: selectedUser.id,
        NIK: selectedUser?.ktp,
        specific_position_id,
        periode_id: Number(periode_id),
      };
      if (bidang_id) {
        dataToSend.bidang_id = bidang_id;
      }
      const response = await fetch(`/api/kepengurusan/kelurahan/create`, {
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
      setIsLoading(false);
    }
  };

  return (
    <>
      {errorMessage && <div className="text-red-500 mb-4 bg-red-100 px-3 py-2 rounded-lg text-center">{cleanedMessage}</div>}
      <div className="border rounded-2xl px-7 py-7 ">
        <Link href={`/dashboard/kepengurusan/village${periode_id ? `?periode_id=${periode_id}` : ""}`}>
          <div className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10">
            <ArrowBack />
            Tambah Kepengurusan
          </div>
        </Link>

        <form className="text-sm mt-5" onSubmit={handleSubmit}>
          {/* Tingkat Kepengurusan & Wilayah Kerja*/}
          <div className="flex gap-5 mb-7">
            <div className="flex flex-col w-full">
              <label className="text-black-2 font-medium mb-2">Tingkat Kepengurusan</label>
              <input type="text" className="bg-bgInput p-3 rounded-2xl placeholder:text-black-2 outline-none" placeholder="PAR" readOnly onChange={(e) => settingkat_kepengurusan_id(Number(e.target.value))} />
            </div>

            <div className="relative w-full">
              <div className="text-black-2 font-medium mb-2">Wilayah Kerja</div>
              <div className="mb-4 bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none cursor-pointer flex justify-between items-center" onClick={() => setDropdownOpenRegional(!dropdownOpenRegional)}>
                <span className="w-[220px] truncate">{village_id ? dataListKel.find((dataListKel: any) => dataListKel?.id === village_id)?.name || "Pilih Kelurahan" : "Pilih Kelurahan"}</span>
                {/* <span>{city_id?.name || "Pilih Kabupaten"}</span> */}
              </div>

              {dropdownOpenRegional && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md z-10">
                  <input type="search" className="w-full p-2 border-b outline-none" placeholder="Cari Kelurahan" value={searchDistricts} onChange={handleSearchKec} />

                  <div className="max-h-60 overflow-y-auto">
                    {dataListKel.map((dataListKel: any, index: any) => (
                      <div
                        key={dataListKel?.id}
                        onClick={() => {
                          setvillage_id(dataListKel?.id); // Set nilai ID jabatan yang dipilih
                          setDropdownOpenRegional(false); // Tutup dropdown setelah memilih
                        }}
                        className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                        {dataListKel.name}
                        <p className="text-[11px]">Kec. {dataListKel?.district?.district?.name}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Nama, Jabatan */}
          <div className="flex gap-5 mb-7">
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
                        className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                        {user.name} / {user.membershipNumber}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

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
                      }}
                      className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                      {dataPosition.position_name}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* OPSIONAL BIDANG  */}
          {position_id === 13 && (
            <div className="relative w-full mb-7">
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
              <label className="text-black-2 font-medium mb-2">NIK</label>
              <input type="text" className="bg-bgInput p-3 rounded-2xl placeholder:text-[#D9D9D9] outline-none" placeholder="Masukkan NIK" maxLength={16} value={selectedUser?.ktp} readOnly />
            </div>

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
            <Link href={`/dashboard/kepengurusan/district${periode_id ? `?periode_id=${periode_id}` : ""}`}>
              <div className="border border-primary2 px-6 py-3 text-primary2 rounded-lg">
                <button>Batal</button>
              </div>
            </Link>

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
