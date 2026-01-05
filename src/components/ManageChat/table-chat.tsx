"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search } from "../Pengguna/icon/icon";
import { useRouter } from "next/navigation";
import NoDataImage from "../no-data/noDataImage";
import { Camera01Icon } from "hugeicons-react";

const TableChat = ({ dataChat, page, totalPages }: { dataChat: any[]; page: number; totalPages: number }) => {
  const router = useRouter();
  const [formattedDate, setFormattedDate] = useState("");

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
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full">
        {dataChat && dataChat.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Pengirim</th>
                <th className="font-normal  p-3">Penerima</th>
                <th className="font-normal  p-3">Pesan Terakhir</th>
                <th className="font-normal  p-3">Waktu terakhir</th>
                <th className="font-normal  p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataChat.map((items: any, index: any) => {
                const [formattedDate, setFormattedDate] = useState("");

                useEffect(() => {
                  if (items?.last_message?.created_at) {
                    setFormattedDate(
                      new Date(items.last_message.created_at).toLocaleString("id-ID", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        second: "2-digit",
                        hour12: false,
                      })
                    );
                  }
                }, [items?.last_message?.created_at]);

                return (
                  <tr key={items.conversation_id} className={`text-center text-black-2 text-[14px] border`}>
                    <td className="p-3 capitalize">{index + 1}</td>
                    <td className="p-3 capitalize">{items?.last_message?.sender?.name || "-"}</td>
                    <td className="p-3 capitalize">{items?.last_message?.receiver?.name || "-"}</td>
                    {items?.last_message?.message ? (
                      <td className="p-3 max-w-15 truncate cursor-pointer" title={items?.last_message?.message}>
                        {items?.last_message?.message}
                      </td>
                    ) : (
                      <td className="p-3 cursor-pointer flex justify-center items-center gap-2 text-primary4" title={items?.last_message?.message}>
                        <Camera01Icon size={20} /> Foto/Video
                      </td>
                    )}

                    <td className="p-3">{formattedDate || "-"}</td>
                    <td className="p-3 text-primary2 cursor-pointer flex gap-2 justify-center">
                      <Link href={`/dashboard/chat/detail/${items.conversation_id}`}>
                        <span className={`text-primary2`}>Detail</span>
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <>
            <NoDataImage />
          </>
        )}
      </div>

      {/* Pagination */}
      {dataChat && dataChat.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange(Number(page) - 1)}
            disabled={Number(page) <= 1}
            className={`px-4 py-2 mx-1 rounded ${Number(page) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>
          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${Number(page)} of ${Number(totalPages)}`}</span>
          <button
            onClick={() => handlePageChange(Number(page) + 1)}
            disabled={Number(page) >= Number(totalPages)}
            className={`px-4 py-2 mx-1 rounded  ${Number(page) >= Number(totalPages) ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default TableChat;
