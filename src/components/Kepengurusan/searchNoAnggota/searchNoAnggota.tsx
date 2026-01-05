"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "@/components/Pengguna/icon/icon";
import Link from "next/link";
import { LoadingSpiner } from "../icons";

export default function SearchNoAnggota({ dataSeacrhAnggota }: any) {
  const [searchKepengurusan, setsearchKepengurusan] = useState("");
  const [nameDropdownOpen, setNameDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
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
      urlParams.set("searchKepengurusan", query);
    } else {
      urlParams.delete("searchKepengurusan");
    }
    router.push(`?${urlParams.toString()}`);
  };

  // Debounce updateSearchParams agar tidak langsung dipanggil
  const handleDebouncedSearch = debounce(updateSearchParams, 300);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setsearchKepengurusan(e.target.value);
    handleDebouncedSearch(e.target.value);
  };

  return (
    <div className="relative flex justify-between  mb-3">
      <div onClick={() => setNameDropdownOpen(!nameDropdownOpen)} className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
        <label>
          <Search />
        </label>
        <input type="search" value={searchKepengurusan} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Nama / Nomor Anggota" />
      </div>

      {nameDropdownOpen && (
        <div className="absolute top-full left-0 mt-2 w-[400px] bg-white border border-gray-300 rounded shadow-md z-10">
          <ul className="max-h-60 overflow-y-auto">
            {dataSeacrhAnggota.map((user: any, index: any) => (
              <Link href={`/dashboard/kepengurusan/${user.endpoint_search}`}>
                <li
                  key={user.id}
                  onClick={() => {
                    setIsLoading(true);
                  }}
                  className={`p-4 cursor-pointer hover:bg-gray-300 flex gap-4 ${index % 2 === 0 ? "bg-gray-200" : "bg-white"}`}>
                  {user.name} / {user.membershipNumber}
                </li>
              </Link>
            ))}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-white  z-20">
                <div role="status">
                  <LoadingSpiner />
                  <span className="sr-only">Loading...</span>
                </div>
              </div>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
