"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/context/dataadmin/store";
import { Search } from "@/components/Pengguna/icon/icon";
import NoDataImage from "@/components/no-data/noDataImage";

const TableAbsenEvents = ({ dataAbsenEvent, page, total }: { dataAbsenEvent: any[]; page: number; total: any }) => {
  const router = useRouter();
  const { dataAdmin } = useAdmin();
  const userId = dataAdmin?.userId;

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
      <div className="flex justify-between mt-10 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label htmlFor="">
            <Search />
          </label>
          <input type="search" value={search} onChange={handleSearch} className="w-full outline-none  placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full">
        {dataAbsenEvent && dataAbsenEvent.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Nama</th>
                <th className="font-normal  p-3">Email</th>
                <th className="font-normal  p-3">Nomor Telepon</th>
                <th className="font-normal  p-3">Tanggal Kehadiran</th>
              </tr>
            </thead>
            <tbody>
              {dataAbsenEvent.map((member, index) => (
                <tr key={member.id} className={`text-center text-black-2 text-[14px] border `}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{member?.user?.name}</td>
                  <td className="p-3 capitalize">{member?.user?.email}</td>
                  <td className="p-3 capitalize">{member?.user?.phone}</td>
                  <td className="p-3">
                    {new Date(member?.created_at).toLocaleDateString("id-ID", {
                      weekday: "long",
                      day: "numeric",
                      month: "numeric",
                      year: "numeric",
                    })}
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
      {dataAbsenEvent && dataAbsenEvent.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange(Number(page) - 1)}
            disabled={Number(page) <= 1}
            className={`px-4 py-2 mx-1 rounded ${Number(page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>
          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${Number(page)} of ${Number(total)}`}</span>
          <button
            onClick={() => handlePageChange(Number(page) + 1)}
            disabled={Number(page) >= Number(total)}
            className={`px-4 py-2 mx-1 rounded  ${Number(page) >= Number(total) ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default TableAbsenEvents;
