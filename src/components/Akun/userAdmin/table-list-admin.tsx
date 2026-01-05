"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconAkun } from "../icon";
import { Search } from "@/components/Pengguna/icon/icon";

const TableListAkunAdmin = ({ dataListAkunAdmin, currentPage, totalPages }: { dataListAkunAdmin: any[]; currentPage: number; totalPages: number }) => {
  const [search, setsearch] = useState("");
  const router = useRouter();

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
    setsearch(e.target.value);
    handleDebouncedSearch(e.target.value);
  };

  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };

  return (
    <div className=" rounded-2xl p-4">
      <div className="flex justify-between mt-5 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label>
            <Search />
          </label>
          <input type="search" value={search} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2">
        {dataListAkunAdmin.map((items: any) => {
          return (
            <div className="border rounded-xl py-4 px-3 flex justify-between items-center mt-3 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex gap-3">
                <div>
                  <IconAkun />
                </div>
                <div className="flex gap-10 items-center">
                  <div className="flex flex-col text-start">
                    <div className="text-primary2 text-[16px] font-semibold">{items?.name}</div>
                    <div className="text-[12px]">{items?.role?.name}</div>
                  </div>
                  <div>
                    <div className={`px-2 py-1 rounded-lg text-sm ${items?.status ? "bg-green-100 text-primary4" : "bg-red-100 text-red-600"}`}>{items?.status ? "Aktif" : "Tidak Aktif"}</div>
                  </div>
                </div>
              </div>
              <Link href={`/dashboard/akun/user-admin/detail/${items?.id}`}>
                <div className="text-black-2 font-medium">Lihat Detail</div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {dataListAkunAdmin && dataListAkunAdmin.length > 0 && (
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
    </div>
  );
};

export default TableListAkunAdmin;
