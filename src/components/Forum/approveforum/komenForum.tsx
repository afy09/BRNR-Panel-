"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Close, Search } from "@/components/Pengguna/icon/icon";
import NoDataImage from "@/components/no-data/noDataImage";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";

const KomenVideo = ({ dataKomen, currentPage, totalPages }: { dataKomen: any[]; currentPage: number; totalPages: any }) => {
  const router = useRouter();
  const [isPopupOpenSuspen, setIsPopupOpenSuspen] = useState(false);
  const handleOpenPopupSuspend = (id: string) => {
    setSelectedKomenId(id);
    setIsPopupOpenSuspen(true);
  };
  const handleClosePopupSuspend = () => setIsPopupOpenSuspen(false);
  const [showPopupSuspend, setShowPopupSuspend] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [selectedKomenId, setSelectedKomenId] = useState<string | null>(null);

  const handlePageChange = (newPage: number) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("commentPage", newPage.toString());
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

  const convertDeltaToString = (delta: any) => {
    if (!Array.isArray(delta)) return ""; // Cegah error jika bukan array
    return delta.map((item) => item.insert).join("") || "";
  };

  const handleStatus = async (id: string) => {
    setIsLoadingDelete(true);
    try {
      const currentKomen = dataKomen.find((komen) => komen.id === id);
      if (!currentKomen) {
        alert("Komen not found.");
        return;
      }
      const newStatus = currentKomen.status !== "SUSPENDED" ? "SUSPENDED" : "ACTIVE";
      const response = await fetch(`/api/datavideo/updateKomentar?id=${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          status: newStatus,
        }),
      });

      if (response.ok) {
        setShowPopupSuspend(true);
      } else {
        alert("Failed to update status. Please try again.");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoadingDelete(false);
      setIsPopupOpenSuspen(false);
    }
  };

  return (
    <>
      <div className="border rounded-xl p-4 mt-10">
        <div className="flex justify-between items-start mt-2 mb-5">
          <h1 className="font-semibold text-xl text-black-2">Komentar</h1>
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label htmlFor="">
              <Search />
            </label>
            <input type="search" value={search} onChange={handleSearch} className="w-full outline-none  placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>
        </div>
        {dataKomen && dataKomen.length > 0 ? (
          <>
            {dataKomen.map((member: any) => (
              <div key={member.id} className="mt-4 flex flex-col gap-1 border rounded-xl p-4 text-black-2">
                <div className="flex gap-4">
                  <div className="w-40 font-medium">Pengguna</div>
                  <div>{member?.user?.name}</div>
                </div>

                <div className="flex gap-4">
                  <div className="w-40 font-medium">Tanggal Komentar</div>
                  <div>{member?.createdAt && new Date(member?.createdAt).toLocaleDateString("id-ID")}</div>
                </div>

                <div className="flex gap-4">
                  <div className="w-40 font-medium">Komentar</div>
                  <div>{convertDeltaToString(JSON.parse(member.content))}</div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between">
                    <div className="w-40 font-medium">Balasan Komentar :</div>
                    {/* <div onClick={() => handleOpenPopupSuspend(member.id)} className="font-medium text-red-500 cursor-pointer text-sm">
                      {member?.status === "SUSPENDED" ? "Unsuspend Komentar" : "Suspend Komentar"}
                    </div> */}
                  </div>
                  <div className="flex gap-2 border rounded-xl p-4 text-black-2">
                    {member?.replies.map((reply: any) => (
                      <div key={reply.id} className="bg-gray-300 rounded-lg px-2 py-1">
                        {convertDeltaToString(JSON.parse(reply?.content))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            <NoDataImage />
          </>
        )}
        {/* Pagination */}
        {dataKomen && dataKomen.length > 0 && (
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
      </div>

      {isPopupOpenSuspen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupSuspend}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">Apakah anda yakin ?</h1>

            <div className="mt-6 flex justify-center gap-2">
              <button
                onClick={() => {
                  if (selectedKomenId) {
                    handleStatus(selectedKomenId);
                  }
                }}
                className="px-12 py-2 bg-red-600 text-white rounded-lg">
                {isLoadingDelete ? `Loading...` : `Ya, Yakin`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupSuspend}>
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopupSuspend && <AlertUpdateSuccses />}
    </>
  );
};

export default KomenVideo;
