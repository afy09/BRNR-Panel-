"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Close, Search } from "@/components/Pengguna/icon/icon";
import { useRouter } from "next/navigation";
import { useSocket } from "@/hooks/useSocket";
import NoDataImage from "@/components/no-data/noDataImage";

const TableLiveVideo = ({ dataLive, currentPage, totalPages }: { dataLive: any[]; currentPage: number; totalPages: number }) => {
  const router = useRouter();
  const socket = useSocket();
  const [isPopupOpenSuspen, setIsPopupOpenSuspen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [selectedLiveId, setSelectedLiveId] = useState<string | null>(null);
  const [showPopupSuspend, setShowPopupSuspend] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);

  const handleOpenPopupDelete = (id: string, userId: string) => {
    setSelectedLiveId(id);
    setSelectedUserId(userId);
    setIsPopupOpenSuspen(true);
  };
  const handleClosePopupDelete = () => setIsPopupOpenSuspen(false);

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

  const handleStatus = async () => {
    if (!selectedLiveId || !selectedUserId) return;

    setIsLoadingDelete(true);

    try {
      // Kirim emit WebSocket untuk menghentikan live video
      socket?.emit("leaveRoom", {
        roomId: selectedLiveId,
        userId: selectedUserId,
        role: "host",
      });

      alert("Live video dihentikan.");
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoadingDelete(false);
      setIsPopupOpenSuspen(false);
    }
  };

  return (
    <>
      <div>
        <div className="flex justify-between mb-3 mt-6">
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label>
              <Search />
            </label>
            <input value={search} onChange={handleSearch} type="search" className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>
        </div>
      </div>

      <div className="w-full">
        {dataLive && dataLive.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Nama Pengguna</th>
                <th className="font-normal  p-3">Judul Live Video</th>
                <th className="font-normal  p-3">Jumlah Penonton</th>

                <th className="font-normal  p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataLive.map((items: any, index: any) => (
                <tr key={items.id} className={`text-center text-black-2 text-[14px] border`}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{items?.user?.name}</td>
                  <td className="p-3 capitalize">{items?.title}</td>
                  <td className="p-3 capitalize">{items?.total_view}</td>

                  <td className="p-3 text-primary2 cursor-pointer flex gap-2 justify-center items-center">
                    <Link href={`/dashboard/video/livestream/detail/${items.id}`}>
                      <span className={`text-primary2`}>Detail</span>
                    </Link>
                    <span>|</span>

                    <span className={`text-red-600`} onClick={() => handleOpenPopupDelete(items.id, items.user.id)}>
                      Hentikan
                    </span>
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
      {dataLive && dataLive.length > 0 && (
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

      {isPopupOpenSuspen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">Apakah anda yakin ?</h1>

            <div className="mt-6 flex justify-center gap-2">
              <button onClick={handleStatus} className="px-12 py-2 bg-red-600 text-white rounded-lg">
                {isLoadingDelete ? "Loading..." : "Ya, Hentikan"}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TableLiveVideo;
