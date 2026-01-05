"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconPengerus } from "../Kepengurusan/icons";
import { ArrowBack } from "../Pengguna/icon/icon";
import { Search } from "../Pengguna/icon/icon";
import NoDataImage from "../no-data/noDataImage";

const DetailRincian = ({ detailRinci, current_page, total_page }: { detailRinci: any[]; current_page: number; total_page: number }) => {
  const [searchCities, setsearchCities] = useState("");
  const router = useRouter();

  const to = detailRinci?.[0]?.to ?? "";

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

  return (
    <section className="border rounded-2xl p-4">
      <div className="flex justify-between px-6 pt-3">
        <div className="flex gap-3 items-center ">
          <Link href={"/dashboard/rincian"}>
            <div>
              <ArrowBack />
            </div>
          </Link>
          <div className="text-[20px] text-black-2 font-semibold">{to}</div>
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
      <div className="mt-5  w-full">
        {detailRinci && detailRinci.length > 0 ? (
          to === "DPP" ? (
            <div className="w-full">
              {detailRinci?.[0].items && detailRinci?.[0].items.length > 0 ? (
                <table className="table-auto w-full">
                  <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
                    <tr>
                      <th className="font-normal p-3">No</th>
                      <th className="font-normal p-3">Jenis Transaksi</th>
                      <th className="font-normal p-3">Jumlah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {detailRinci?.[0]?.items?.map((items: any, index: number) => (
                      <tr key={items.id} className="text-center text-black-2 text-[14px] border">
                        <td className="p-3 capitalize">{index + 1}</td>
                        <td className="p-3 capitalize">{items?.transaksi?.ppob_type?.name}</td>
                        <td className="p-3 capitalize">Rp. {items?.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <NoDataImage />
              )}
            </div>
          ) : (
            <div className="grid grid-cols-4 w-full gap-4">
              {detailRinci.map((rincian) => (
                <Link key={rincian.areaId} href={`/dashboard/rincian/detailTran/${rincian.to}?areaId=${rincian.areaId}`} className="w-full">
                  <div className="border rounded-xl py-4 px-3 flex gap-3 mt-3 hover:shadow-lg transition-shadow cursor-pointer ">
                    <div>
                      <IconPengerus />
                    </div>
                    <div className="flex flex-col text-start">
                      <div className="text-[#00531F] text-[16px] font-semibold"> {rincian?.areaName}</div>
                      <div className="text-[12px]">Jumlah : Rp. {rincian?.amountTotal?.toLocaleString("id-ID")}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )
        ) : (
          <NoDataImage />
        )}
      </div>

      {/* Pagination */}
      {detailRinci && detailRinci.length > 0 && (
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
    </section>
  );
};

export default DetailRincian;
