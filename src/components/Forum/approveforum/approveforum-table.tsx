"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowBack, Search } from "@/components/Pengguna/icon/icon";
import NoDataForum from "@/components/no-data/noDataForum";

const ApproveTable = ({ dataApproveForum, current_page, total_page }: { dataApproveForum: any[]; current_page: number; total_page: number }) => {
  const router = useRouter();
  // FITUR SEARCH AND PAGINATION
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

  // Fungsi untuk menangani perubahan halaman
  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };
  return (
    <>
      <div className="border rounded-lg">
        <Link href={"/dashboard/forum"}>
          <div className=" p-4 rounded-2xl text-[#252525] text-[20px] font-mediums mb-4 flex gap-3 items-center">
            <ArrowBack />
            Detail
          </div>
        </Link>

        <div className="m-4 p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label htmlFor="">
            <Search />
          </label>
          <input type="search" value={search} onChange={handleSearch} className="w-full outline-none  placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>

        <div className="w-full">
          {dataApproveForum && dataApproveForum.length > 0 ? (
            <table className="w-full">
              <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
                <tr>
                  <th className="font-normal p-3">No</th>
                  <th className="font-normal p-3">Nama Pengguna</th>
                  <th className="font-normal p-3">Judul Forum</th>
                  <th className="font-normal p-3">Kategori</th>
                  <th className="font-normal p-3">Tanggal di buat</th>
                  <th className="font-normal p-3">Status</th>
                  <th className="font-normal p-3">Title</th>
                </tr>
              </thead>
              <tbody>
                {dataApproveForum.map((member, index) => (
                  <tr key={member.id} className="text-center text-black-2 text-[14px] border">
                    <td className="p-3 uppercase">{index + 1}</td>
                    <td className="p-3">{member.nama_pengguna}</td>
                    <td className="p-3">{member.judul_forum}</td>
                    <td className="p-3">{member.kategori}</td>
                    <td className="p-3">
                      {" "}
                      {new Date(member?.tanggal_dibuat).toLocaleDateString("id-ID", {
                        weekday: "long",
                        day: "numeric",
                        month: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-2 capitalize">
                      <p className="bg-[#FAF7EB] text-[#FF9500] text-[12px] rounded-full px-3 py-1">{member.status}</p>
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
          ) : (
            <>
              <NoDataForum />
            </>
          )}
        </div>

        {/* Pagination */}
        {dataApproveForum && dataApproveForum.length > 0 && (
          <div className="flex justify-end items-center m-4 text-[12px]">
            <button
              onClick={() => handlePageChange(Number(current_page) - 1)}
              disabled={Number(current_page) <= 1}
              className={`px-4 py-2 mx-1 rounded ${Number(current_page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
              Prev
            </button>
            <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${Number(current_page)} of ${Number(total_page)}`}</span>
            <button
              onClick={() => handlePageChange(Number(current_page) + 1)}
              disabled={Number(current_page) >= Number(total_page)}
              className={`px-4 py-2 mx-1 rounded  ${Number(current_page) >= Number(total_page) ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default ApproveTable;
