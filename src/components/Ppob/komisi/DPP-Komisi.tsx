"use client";

import React, { useState } from "react";
import Link from "next/link";
import NoData from "@/components/no-data/noData";
import { useRouter } from "next/navigation";
import { Search } from "@/components/Pengguna/icon/icon";
import NoDataImage from "@/components/no-data/noDataImage";
import { usePathname } from "next/navigation";

const TableKoinKomisiDPP = ({ dataDPP }: { dataDPP: any }) => {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const tabs = [
    { label: "DPP", path: "/dashboard/ppob/komisi", id: 1 },
    { label: "DPW", path: "/dashboard/ppob/komisi/dpw", id: 2 },
    { label: "DPC", path: "/dashboard/ppob/komisi/dpc", id: 3 },
    { label: "PAC", path: "/dashboard/ppob/komisi/pac", id: 4 },
    { label: "PAR", path: "/dashboard/ppob/komisi/par", id: 5 },
  ];
  const currentPath = usePathname();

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

  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };
  return (
    <>
      <div className="border rounded-lg">
        <div className="flex justify-between px-4 py-4 ">
          {/* Tabs Navigation */}
          <div className="flex items-center gap-4">
            {tabs.map((tab) => (
              <Link key={tab.label} href={tab.path} className={`px-4 py-2 rounded-lg capitalize transition-all ${currentPath === tab.path ? "bg-primary2 text-white" : "bg-[#E8E8E8] text-[#828282]"} `}>
                {tab.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="p-3 w-[400px] m-4 outline-none border rounded-2xl flex gap-2 items-center">
          <label>
            <Search />
          </label>
          <input type="search" value={search} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>
        <div className="w-full">
          {dataDPP && dataDPP.length > 0 ? (
            <>
              <table className="w-full">
                <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
                  <tr>
                    <th className="font-normal p-3">No</th>
                    <th className="font-normal p-3">Jenis Transaksi</th>
                    <th className="font-normal p-3">Jumlah (Rp)</th>
                    <th className="font-normal p-3">Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {dataDPP.map((member: any, index: any) => (
                    <tr key={member.id} className="text-center text-black-2 text-[14px] border">
                      <td className="p-3 uppercase">{index + 1}</td>
                      <td className="p-3 uppercase">{member.transaksi?.ppob_type?.name}</td>
                      <td className="p-3">{member.amount?.toLocaleString("id-ID")}</td>
                      <td className="p-3">{member.createdAt ? new Date(member.createdAt).toLocaleDateString("id-ID") : "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              {/* {dataPulsa && dataPulsa.length > 0 && (
              <div className="flex justify-end items-center mt-6 mb-3 me-3 text-[12px]">
                <button
                  onClick={() => handlePageChange(current_page_pulsa - 1)}
                  disabled={current_page_pulsa <= 1}
                  className={`px-4 py-2 mx-1 rounded ${current_page_pulsa <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
                  Prev
                </button>
                <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${current_page_pulsa} of ${total_page_pulsa}`}</span>
                <button
                  onClick={() => handlePageChange(current_page_pulsa + 1)}
                  disabled={current_page_pulsa >= total_page_pulsa}
                  className={`px-4 py-2 mx-1 rounded  ${current_page_pulsa >= total_page_pulsa ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
                  Next
                </button>
              </div>
            )} */}
            </>
          ) : (
            <>
              <NoDataImage />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default TableKoinKomisiDPP;
