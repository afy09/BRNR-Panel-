"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Search } from "../Pengguna/icon/icon";
import { useRouter } from "next/navigation";
import NoDataImage from "../no-data/noDataImage";
import EditMaintenance from "./edit-maintenance";

const TableMaintenance = ({ dataMaintenance, current_page, total_page }: { dataMaintenance: any[]; current_page: number; total_page: number }) => {
  const router = useRouter();
  const [selectedItem, setSelectedItem] = useState(null);

  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };

  const [search, setSearch] = useState("");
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

  return (
    <>
      <div>
        <div className="flex justify-between mb-3">
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label>
              <Search />
            </label>
            <input value={search} onChange={handleSearch} type="search" className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>

          <Link href={"/dashboard/maintenance/tambah"}>
            <div>
              <button className="text-sm text-white bg-primary2 rounded-xl px-5 py-4 flex items-center">Buat Maintenance</button>
            </div>
          </Link>
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full">
        {dataMaintenance && dataMaintenance.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Judul Maintenance</th>
                <th className="font-normal  p-3">Deskripsi</th>
                <th className="font-normal  p-3">Waktu Mulai</th>
                <th className="font-normal  p-3">Waktu Selesai</th>
                <th className="font-normal  p-3">Status</th>
                <th className="font-normal  p-3">Edit</th>
              </tr>
            </thead>
            <tbody>
              {dataMaintenance.map((items, index) => (
                <tr key={items.id} className={`text-center text-black-2 text-[14px] border`}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{items?.judul_maintenance}</td>
                  <td className="p-3 capitalize max-w-5 truncate" title={items?.description}>
                    {items?.description}
                  </td>
                  <td className="p-3">
                    {items?.startTime &&
                      new Intl.DateTimeFormat("en-US", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        hour12: false,
                      }).format(new Date(items.startTime))}
                  </td>
                  <td className="p-3">
                    {items?.endTime &&
                      new Intl.DateTimeFormat("en-US", {
                        year: "numeric",
                        month: "2-digit",
                        day: "2-digit",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        hour12: false,
                      }).format(new Date(items.endTime))}
                  </td>
                  <td className="p-3 ">
                    <p className={`${items?.status === "Aktif" ? "text-primary2 rounded-lg bg-green-100 " : items?.status === "Tidak Aktif" ? "text-red-700 bg-red-100 rounded-lg" : ""}`}>{items?.status}</p>
                  </td>
                  <td onClick={() => setSelectedItem(items)} className="p-3 text-primary2 cursor-pointer flex gap-2 justify-center">
                    <span className={`text-primary2 ${items.status === "SUSPENDED" ? "hidden" : ""}`}>Edit</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <>
            <NoDataImage />
          </>
        )}
      </div>

      {/* Pagination */}
      {dataMaintenance && dataMaintenance.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange(Number(current_page) - 1)}
            disabled={Number(current_page) <= 1}
            className={`px-4 py-2 mx-1 rounded ${Number(current_page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>
          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${Number(current_page)} of ${Number(total_page)}`}</span>
          <button
            onClick={() => handlePageChange(Number(current_page) + 1)}
            disabled={Number(current_page) >= Number(total_page)}
            className={`px-4 py-2 mx-1 rounded  ${Number(current_page) >= Number(total_page) ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}

      {selectedItem && <EditMaintenance data={selectedItem} onClose={() => setSelectedItem(null)} />}
    </>
  );
};

export default TableMaintenance;
