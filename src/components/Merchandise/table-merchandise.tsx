"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Search } from "../Pengguna/icon/icon";
import { useRouter } from "next/navigation";
import NoDataImage from "../no-data/noDataImage";

const TableMerchandise = ({ dataMerchandise, currentPage, totalPages }: { dataMerchandise: any[]; currentPage: number; totalPages: number }) => {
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
        <div className="flex justify-between mb-3">
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label>
              <Search />
            </label>
            <input value={search} onChange={handleSearch} type="search" className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>

          <Link href={"/dashboard/merchandise/tambah-produk"}>
            <div>
              <button className="text-sm text-white bg-primary2 rounded-xl px-5 py-4 flex items-center">Unggah Produk</button>
            </div>
          </Link>
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full">
        {dataMerchandise && dataMerchandise.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Nama Produk</th>
                <th className="font-normal  p-3">Kategori</th>
                <th className="font-normal  p-3">Harga (Rp)</th>
                <th className="font-normal  p-3">Diskon</th>
                <th className="font-normal  p-3">Stok</th>
                <th className="font-normal  p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataMerchandise.map((items, index) => (
                <tr key={items.id} className={`text-center text-black-2 text-[14px] border`}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{items.information?.name}</td>
                  <td className="p-3 capitalize">{items?.information?.category?.name}</td>
                  <td className="p-3">{items?.information?.price?.toLocaleString("id-ID")}</td>
                  <td className="p-3">{items?.information?.discount}%</td>
                  <td className="p-3">{items?.information?.stock}</td>
                  <td className="p-3 text-primary2 cursor-pointer flex gap-2 justify-center">
                    <Link href={`/dashboard/merchandise/detail/${items.id}`}>
                      <span className={`text-primary2 ${items.status === "SUSPENDED" ? "hidden" : ""}`}>Edit</span>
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
      {dataMerchandise && dataMerchandise.length > 0 && (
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

export default TableMerchandise;
