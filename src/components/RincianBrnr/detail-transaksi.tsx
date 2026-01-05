"use client";
import React, { useState } from "react";
import NoDataImage from "../no-data/noDataImage";
import Link from "next/link";
import { ArrowBack, Search } from "../Pengguna/icon/icon";
import { useRouter } from "next/navigation";

const DetailTransaksiRinci = ({ detailRinciTrans, current_page, total_page }: { detailRinciTrans: any; current_page: any; total_page: any }) => {
  const [searchCities, setsearchCities] = useState("");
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
    setsearchCities(e.target.value);
    handleDebouncedSearch(e.target.value);
  };

  const handlePageChange = (newPage: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };

  const to = detailRinciTrans.items?.[0]?.distributeTo?.to ?? "";

  return (
    <>
      <div className="flex justify-between px-6 pt-3">
        <div className="flex gap-3 items-center ">
          <Link href={`/dashboard/rincian/detail/${to}`}>
            <div>
              <ArrowBack />
            </div>
          </Link>
          <div className="text-[20px] text-black-2 font-semibold">Detail Transaksi</div>
        </div>
      </div>

      <div className="flex justify-between mt-10 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label>
            <Search />
          </label>
          <input type="search" value={searchCities} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full">
        {detailRinciTrans.items && detailRinciTrans.items.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Jenis Transaksi</th>
                <th className="font-normal  p-3">Jumlah</th>
              </tr>
            </thead>
            <tbody>
              {detailRinciTrans.items.map((items: any, index: any) => (
                <tr key={items.id} className={`text-center text-black-2 text-[14px] border`}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{items?.transaksi?.ppob_type?.name}</td>
                  <td className="p-3 capitalize">Rp. {items?.amount}</td>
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
      {detailRinciTrans.items && detailRinciTrans.items.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange((Number(current_page) - 1).toString())}
            disabled={Number(current_page) <= 1}
            className={`px-4 py-2 mx-1 rounded ${Number(current_page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>

          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${current_page} of ${total_page}`}</span>

          <button
            onClick={() => handlePageChange((Number(current_page) + 1).toString())}
            disabled={Number(current_page) >= total_page}
            className={`px-4 py-2 mx-1 rounded ${Number(current_page) >= total_page ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default DetailTransaksiRinci;
