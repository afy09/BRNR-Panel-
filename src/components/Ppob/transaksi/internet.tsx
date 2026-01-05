"use client";

import React, { useState } from "react";
import Link from "next/link";
import NoData from "@/components/no-data/noData";
import { useRouter } from "next/navigation";
import { Search } from "@/components/Pengguna/icon/icon";

const TableForum = ({ dataInternet, current_page_internet_kabel, total_page_internet_kabel }: { dataInternet: any[]; current_page_internet_kabel: number; total_page_internet_kabel: number }) => {
  const [search, setSearch] = useState("");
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
      <div className="p-3 w-[400px] m-4 outline-none border rounded-2xl flex gap-2 items-center">
        <label>
          <Search />
        </label>
        <input type="search" value={search} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
      </div>
      <div className="w-full">
        {dataInternet && dataInternet.length > 0 ? (
          <>
            <table className="w-full">
              <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
                <tr>
                  <th className="font-normal p-3">Kode Produk</th>
                  <th className="font-normal p-3">Id Pelanggan</th>

                  <th className="font-normal p-3">Nominal</th>
                  <th className="font-normal p-3">Status</th>
                  <th className="font-normal p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {dataInternet.map((member: any) => (
                  <tr key={member.id} className="text-center text-black-2 text-[14px] border">
                    <td className="p-3 uppercase">{member.product_code}</td>
                    <td className="p-3">{member.idpelanggan}</td>

                    <td className="p-3">{new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(member.nominal).replace("IDR", "").trim()}</td>

                    <td className="p-3 capitalize ">
                      <p
                        className={`${member.status === "success" ? "text-primary2  rounded-lg bg-green-100 " : member.status === "Diproses" ? "text-red-700 bg-red-100 rounded-lg" : member.status === "pending" ? "text-yellow-700 bg-yellow-100 rounded-lg" : ""}`}>
                        {member.status}
                      </p>
                    </td>

                    <td className="p-3 text-primary2 cursor-pointer">
                      {" "}
                      <Link href={`/dashboard/forum/detail/${member.id_forum}`}>
                        <span className="text-primary2">Detail</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {dataInternet && dataInternet.length > 0 && (
              <div className="flex justify-end items-center mt-6 mb-3 me-3 text-[12px]">
                <button
                  onClick={() => handlePageChange(current_page_internet_kabel - 1)}
                  disabled={current_page_internet_kabel <= 1}
                  className={`px-4 py-2 mx-1 rounded ${current_page_internet_kabel <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
                  Prev
                </button>
                <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${current_page_internet_kabel} of ${total_page_internet_kabel}`}</span>
                <button
                  onClick={() => handlePageChange(current_page_internet_kabel + 1)}
                  disabled={current_page_internet_kabel >= total_page_internet_kabel}
                  className={`px-4 py-2 mx-1 rounded  ${current_page_internet_kabel >= total_page_internet_kabel ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
                  Next
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <NoData />
          </>
        )}
      </div>
    </>
  );
};

export default TableForum;
