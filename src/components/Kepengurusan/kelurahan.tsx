"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconPengerus } from "./icons";
import { ArrowBack } from "../Pengguna/icon/icon";
import { Search } from "../Pengguna/icon/icon";

const Kecamatan = ({ dataKelurahan, current_page, total_page, searchParams }: { dataKelurahan: any[]; current_page: number; total_page: number; searchParams: { periode_id?: string } }) => {
  const [searchVillages, setsearchVillages] = useState("");
  const periode_id = searchParams.periode_id;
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
      urlParams.set("searchVillages", query);
    } else {
      urlParams.delete("searchVillages");
    }
    router.push(`?${urlParams.toString()}`);
  };

  // Debounce updateSearchParams agar tidak langsung dipanggil
  const handleDebouncedSearch = debounce(updateSearchParams, 300);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchVillages(e.target.value);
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
          <Link href={"/dashboard/kepengurusan/village/periode"}>
            <div>
              <ArrowBack />
            </div>
          </Link>
          <div className="text-[20px] text-black-2 font-semibold">PAR</div>
        </div>

        <Link href={`/dashboard/kepengurusan/tambah-kelurahan?periode_id=${periode_id}`}>
          <div className="border border-primary2  px-4 py-2 text-primary2 rounded-lg">
            <button>Tambah Kepengurusan</button>
          </div>
        </Link>
      </div>

      <div className="flex justify-between mt-10 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label>
            <Search />
          </label>
          <input type="search" value={searchVillages} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Kelurahan" />
        </div>
      </div>
      <div className="mt-5 flex gap-4 flex-wrap">
        {dataKelurahan.map((Kelurahan: any) => {
          // Ekstrak nama setelah angka

          return (
            <Link key={Kelurahan.id} href={`/dashboard/kepengurusan/village/table-village?periode_id=${periode_id}&village_id=${Kelurahan.id}`} className="w-[32%]">
              <div className="border rounded-xl py-4 px-3 flex gap-3 mt-3 hover:shadow-lg transition-shadow cursor-pointer">
                <div>
                  <IconPengerus />
                </div>
                <div className="flex flex-col text-start">
                  <div className="text-[#00531F] text-[16px] font-semibold">{Kelurahan?.name}</div>
                  <div className="text-[12px]">Kec. {Kelurahan?.district?.district?.name}</div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination */}
      {dataKelurahan && dataKelurahan.length > 0 && (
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

export default Kecamatan;
