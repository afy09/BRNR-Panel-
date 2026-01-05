"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Search } from "@/components/Pengguna/icon/icon";
import { useRouter } from "next/navigation";
import NoDataImage from "@/components/no-data/noDataImage";

const TableKoinVideo = ({ dataKoinVideo, currentPage, totalPages }: { dataKoinVideo: any[]; currentPage: number; totalPages: number }) => {
  const router = useRouter();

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
        <div className="flex justify-between mb-3 mt-6">
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label>
              <Search />
            </label>
            <input value={search} onChange={handleSearch} type="search" className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>

          <Link href={"/dashboard/video/koin/tambah-koin"}>
            <div>
              <button className="text-sm text-white bg-primary2 rounded-xl px-5 py-4 flex items-center">Tambah Koin</button>
            </div>
          </Link>
        </div>
      </div>

      <div className="w-full">
        {dataKoinVideo && dataKoinVideo.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Nama Paket</th>
                <th className="font-normal  p-3">Jumlah Koin</th>
                <th className="font-normal  p-3">Harga Koin</th>
                <th className="font-normal  p-3">Status</th>
                <th className="font-normal  p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataKoinVideo.map((items: any, index: any) => (
                <tr key={items.id} className={`text-center text-black-2 text-[14px] border`}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{items?.name}</td>
                  <td className="p-3 capitalize">{items?.amount}</td>
                  <td className="p-3 capitalize">Rp. {items?.price?.toLocaleString("id-ID")}</td>
                  <td className="p-3 capitalize ">
                    <p className={`${items.status === "AKTIF" ? "text-primary2 bg-green-100 rounded-lg" : items.status === "TIDAK AKTIF" ? "text-red-700 bg-red-100 rounded-lg" : ""}`}>{items.status}</p>
                  </td>
                  <td className="p-3 text-primary2 cursor-pointer flex gap-2 justify-center">
                    <Link href={`/dashboard/video/koin/detail/${items.id}`}>
                      <span className={`text-primary2`}>Edit</span>
                    </Link>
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
      {dataKoinVideo && dataKoinVideo.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange(Number(currentPage) - 1)}
            disabled={Number(currentPage) <= 1}
            className={`px-4 py-2 mx-1 rounded ${Number(currentPage) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>
          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${Number(currentPage)} of ${Number(totalPages)}`}</span>
          <button
            onClick={() => handlePageChange(Number(currentPage) + 1)}
            disabled={Number(currentPage) >= Number(totalPages)}
            className={`px-4 py-2 mx-1 rounded  ${Number(currentPage) >= Number(totalPages) ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default TableKoinVideo;
