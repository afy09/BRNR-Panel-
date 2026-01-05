"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import AlertSuccses from "../Succses/alert-succses";

const PageKepengurusan = ({ dataPeriodeYear }: { dataPeriodeYear: any[] }) => {
  const tabs = [
    { label: "DPP", path: "/dashboard/kepengurusan/nasional/periode", id: 1 },
    // { label: "regional", path: "/dashboard/kepengurusan/regional/periode-not", id: 2 },
    { label: "DPW", path: "/dashboard/kepengurusan/province/periode", id: 3 },
    { label: "DPC", path: "/dashboard/kepengurusan/city/periode", id: 4 },
    { label: "PAC", path: "/dashboard/kepengurusan/district/periode", id: 5 },
    { label: "PAR", path: "/dashboard/kepengurusan/village/periode", id: 6 },
  ];

  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  // Mendapatkan path saat ini menggunakan usePathname
  const currentPath = usePathname();

  // State untuk melacak klik tab dan popup
  const [isClicked, setIsClicked] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleTabClick = (id: number) => {
    settingkat_kepengurusan_id(id);
    setIsClicked(true);
  };

  useEffect(() => {
    const activeTab = tabs.find((tab) => tab.path === currentPath);
    if (activeTab) {
      settingkat_kepengurusan_id(activeTab.id);
      setName(`Periode ${activeTab.label}`); // Atur nilai name berdasarkan label tab
    }
  }, [currentPath]);

  const handleTabClickTambah = () => {
    setIsPopupOpen(true);
  };

  const handleClosePopup = () => {
    setIsPopupOpen(false);
  };

  const [name, setName] = useState<string>("");
  const [tingkat_kepengurusan_id, settingkat_kepengurusan_id] = useState<number>(0);
  const [status, setStatus] = useState<string>("ACTIVE");
  const [start_date, setStartDate] = useState<string>("");
  const [end_date, setEndDate] = useState<string>("");
  const [selectedStartDate, setSelectedStartDate] = useState<string>("");
  const [selectedEndDate, setSelectedEndDate] = useState<string>("");

  const isFormValid = tingkat_kepengurusan_id && name && status && start_date && end_date;
  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const dataToSend = {
        tingkat_kepengurusan_id,
        name,
        start_date,
        end_date,
        status,
      };
      const response = await fetch(`/api/kepengurusan/periode/periode_nasional/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (response.ok) {
        setShowPopup(true);
      } else {
        const errorResponse = await response.json();
        alert(`Gagal mengirim data: ${errorResponse.message}`);
      }
    } catch (error) {
      console.error("Error sending data:", error);
      alert("Terjadi kesalahan saat mengirim data.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedYear = e.target.value;
    setSelectedStartDate(selectedYear);
    const startDate = new Date(`${selectedYear}`); // Menambahkan format bulan, tanggal, dan waktu
    setStartDate(startDate.toISOString());
  };

  const handleEndDateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedYear = e.target.value;
    setSelectedEndDate(selectedYear);
    const endDate = new Date(`${selectedYear}`); // Menambahkan format bulan, tanggal, dan waktu
    setEndDate(endDate.toISOString());
  };

  return (
    <>
      <div className="flex justify-between">
        {/* Tabs Navigation */}
        <div className="flex items-center gap-4">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={tab.path}
              onClick={() => handleTabClick(tab.id)}
              className={`px-4 py-2 rounded-lg capitalize transition-all ${currentPath === tab.path ? "bg-primary2 text-white" : "bg-[#E8E8E8] text-[#828282]"} ${isClicked ? "animate-pulse" : ""}`}>
              {tab.label}
            </Link>
          ))}
        </div>

        {/* Tombol Tambah Kepengurusan */}
        <div onClick={handleTabClickTambah} className="border  border-primary2 px-6 py-2 rounded-lg text-primary2 cursor-pointer">
          Tambah Periode
        </div>
      </div>

      {/* Popup Tambah Periode */}
      {isPopupOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-999999">
          <div className="bg-white w-[500px] px-6 py-6 rounded-2xl shadow-lg ms-60">
            <h2 className="text-2xl font-semibold mb-4 text-[#252525]">Tambah Periode</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block font-medium mb-1">Periode Awal</label>
                <select value={selectedStartDate} className="w-full p-2 border rounded-md" onChange={handleStartDateChange}>
                  <option value="" disabled>
                    Pilih Periode
                  </option>
                  {dataPeriodeYear.map((year) => (
                    <option key={year.id} value={year.year_name}>
                      {year.year_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-medium mb-1">Periode Akhir</label>
                <select value={selectedEndDate} className="w-full p-2 border rounded-md" onChange={handleEndDateChange}>
                  <option value="" disabled>
                    Pilih Periode
                  </option>
                  {dataPeriodeYear.map((year) => (
                    <option key={year.id} value={year.year_name}>
                      {year.year_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-4 mt-6">
                <button type="button" onClick={handleClosePopup} className="border border-primary2 px-4 py-2 rounded-md text-primary2">
                  Batal
                </button>
                <button type="submit" className={`px-6 py-2 rounded-lg ${isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
                  {isLoading ? `Menambahkan` : `Simpan`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default PageKepengurusan;
