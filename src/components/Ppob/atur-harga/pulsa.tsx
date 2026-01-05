"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import DetailHargaPulsa from "./detail-pulsa";
import { Search } from "@/components/Pengguna/icon/icon";
import ExportData from "./export/exportPulsa";
import NoDataImage from "@/components/no-data/noDataImage";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";

const AturHargaPulsa = ({ dataAturHargaPulsa, current_page, total_page, total_data }: { dataAturHargaPulsa: any[]; current_page: string; total_page: number; total_data: number }) => {
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPopupStatus, setShowPopupStatus] = useState(false);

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
    setSearch(e.target.value);
    handleDebouncedSearch(e.target.value);
  };
  const handlePageChange = (newPage: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };

  const handleClick = async (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault(); // ini aman-aman aja meskipun div, cuma sebenernya gak terlalu pengaruh

    setIsLoading(true);
    try {
      const response = await fetch(`/api/ppob/ppob-atur-harga/pulsa/sinkronData`, {
        method: "POST",
      });

      if (response.ok) {
        console.log("Event updated successfully!");
        setShowPopupStatus(true);
      } else {
        console.error("Failed to update event");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className=" rounded-t-2xl ">
        <div className="flex justify-between mt-5 mb-3 ms-3 me-3">
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label>
              <Search />
            </label>
            <input type="search" value={search} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>

          <div className="flex gap-2">
            <div onClick={handleClick} className="cursor-pointer border border-primary2 text-primary2 rounded-xl px-6 py-3 flex items-center">
              {isLoading ? "Loading..." : "Sinkronisasi Data"}
            </div>

            <ExportData data={dataAturHargaPulsa} total_data={total_data} />
          </div>
        </div>
        <div className="w-full">
          {dataAturHargaPulsa && dataAturHargaPulsa.length > 0 ? (
            <table className="w-full">
              <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
                <tr>
                  <th className="font-normal p-3">No</th>
                  <th className="font-normal p-3">Nama Provider</th>
                  <th className="font-normal p-3">Deskripsi</th>
                  <th className="font-normal p-3">Nominal Pulsa</th>
                  <th className="font-normal p-3">Harga Modal (Rp)</th>
                  <th className="font-normal p-3">Harga Jual (Rp)</th>
                  <th className="font-normal p-3">Margin (Rp)</th>
                  <th className="font-normal p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {dataAturHargaPulsa.map((item, index) => {
                  const margin = (item.basePrice * item.sellPrice) / 100;
                  return (
                    <tr key={item.id} className="text-center text-black-2 text-[13px] border">
                      <td className="p-3 uppercase">{index + 1}</td>
                      <td className="p-3 uppercase">{item.operatorName}</td>
                      <td className="p-3 uppercase">{item.description}</td>
                      <td className="p-3 uppercase">{item.value.toLocaleString()}</td>
                      <td className="p-3 capitalize">{item.hargaModel?.toLocaleString()}</td>
                      <td className="p-3 capitalize">{item.hargaJual?.toLocaleString()}</td>
                      <td className="p-3 capitalize">{item.margin?.toLocaleString()}</td>
                      <td className="p-3 flex gap-2 justify-center">
                        <button onClick={() => setSelectedItem(item)} className="text-primary2">
                          Detail
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <NoDataImage />
          )}
        </div>
      </div>

      {/* Pagination */}
      {dataAturHargaPulsa && dataAturHargaPulsa.length > 0 && (
        <div className="flex justify-end items-center my-5 text-[12px]">
          <button
            onClick={() => handlePageChange((parseInt(current_page) - 1).toString())}
            disabled={parseInt(current_page) <= 1}
            className={`px-4 py-2 mx-1 rounded ${parseInt(current_page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>

          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${current_page} of ${total_page}`}</span>

          <button
            onClick={() => handlePageChange((parseInt(current_page) + 1).toString())}
            disabled={parseInt(current_page) >= total_page}
            className={`px-4 py-2 mx-1 rounded ${parseInt(current_page) >= total_page ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}

      {showPopupStatus && <AlertUpdateSuccses />}
      {selectedItem && <DetailHargaPulsa data={selectedItem} onClose={() => setSelectedItem(null)} />}
    </>
  );
};

export default AturHargaPulsa;
