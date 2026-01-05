"use client";
import React, { useEffect, useState } from "react";
import { Close, Search } from "../Pengguna/icon/icon";
import Link from "next/link";
import NoDataForum from "../no-data/noData";
import { useRouter } from "next/navigation";
import { useAdmin } from "@/app/context/dataadmin/store";
import AlertUpdateSuccses from "../Succses/alert-succses-update";

const TableEvents = ({ dataBuatEvents, currentPage, totalPages }: { dataBuatEvents: any[]; currentPage: number; totalPages: number }) => {
  const router = useRouter();
  const { dataAdmin } = useAdmin();
  const userId = dataAdmin?.userId;
  const [suspend, setSuspend] = useState("");
  const [isPopupOpenSuspen, setIsPopupOpenSuspen] = useState(false);
  const handleOpenPopupDelete = (id: string) => {
    setSelectedEventId(id);
    setIsPopupOpenSuspen(true);
  };
  const handleClosePopupDelete = () => setIsPopupOpenSuspen(false);
  const [showPopupSuspend, setShowPopupSuspend] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const updateAdminKepengurusanParams = (urlParams: URLSearchParams) => {
    const isAdminKepengurusan = dataAdmin?.role?.name === "Admin Kepengurusan";
    urlParams.set("isAdminKepengurusan", isAdminKepengurusan.toString());
    return isAdminKepengurusan;
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    updateAdminKepengurusanParams(urlParams);
    router.push(`?${urlParams.toString()}`);
  }, []);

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

  const handleStatus = async (id: string) => {
    setIsLoadingDelete(true);
    try {
      const currentEvent = dataBuatEvents.find((event) => event.id === id);
      if (!currentEvent) {
        alert("Event not found.");
        return;
      }
      const newStatus = currentEvent.status !== "SUSPENDED" ? "SUSPENDED" : "DRAFT";
      const response = await fetch(`/api/dataevent/updateStatus?id=${id}`, {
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
      <div className="flex justify-between mt-10 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label htmlFor="">
            <Search />
          </label>
          <input type="search" value={search} onChange={handleSearch} className="w-full outline-none  placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>

        <div className="flex gap-2">
          <Link
            className={`text-sm  rounded-xl px-6 flex items-center  ${dataAdmin.role?.name !== "Admin Kepengurusan" ? "bg-gray-300 cursor-not-allowed text-gray-400 hidden" : "bg-primary2 text-white cursor-pointer"}`}
            href={`/dashboard/event-buat/tambah-event?userId=${userId}`}>
            <button disabled={dataAdmin.role?.name !== "Admin Kepengurusan"} className="w-full h-full">
              Buat Event
            </button>
          </Link>
        </div>
      </div>

      {/* TABLE */}
      <div className="w-full">
        {dataBuatEvents && dataBuatEvents.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">Judul Event</th>
                <th className="font-normal  p-3">Penyelanggara</th>
                <th className="font-normal  p-3">Tanggal Event</th>
                <th className="font-normal  p-3">Status</th>
                <th className="font-normal  p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataBuatEvents.map((member) => (
                <tr key={member.id} className={`text-center text-black-2 text-[14px] border ${member.status === "SUSPENDED" ? "text-gray-300" : ""}`}>
                  <td className="p-3 capitalize">{member.title}</td>
                  <td className="p-3 capitalize">{member?.penyelenggara?.name}</td>
                  <td className="p-3">
                    {new Date(member?.event_date).toLocaleDateString("id-ID", {
                      weekday: "long",
                      day: "numeric",
                      month: "numeric",
                      year: "numeric",
                    })}
                  </td>
                  <td className="p-3 capitalize ">
                    <p
                      className={`${member.status === "UPCOMING" || member.status === "ONGOING" ? "text-yellow-600  rounded-lg bg-yellow-100 " : member.status === "CANCELLED" || member.status === "SUSPENDED" ? "text-red-700 bg-red-100 rounded-lg" : member.status === "COMPLETED" ? "text-primary2 bg-green-100 rounded-lg" : "text-gray-600 bg-gray-200 rounded-lg"}`}>
                      {member.status}
                    </p>
                  </td>

                  <td className="p-3 text-primary2 cursor-pointer flex gap-2 justify-center">
                    <Link href={`/dashboard/event-buat/detail/${member.id}?userId=${userId}`}>
                      <span className={`text-primary2 ${member.status === "SUSPENDED" ? "hidden" : ""}`}>Detail</span>
                    </Link>

                    {dataAdmin.role?.name === "Super Admin" || dataAdmin.role?.name === "Administrator" ? (
                      <span className="text-[#FF3B30] cursor-pointer" onClick={() => handleOpenPopupDelete(member.id)}>
                        <span className={`text-gray-500 ${member.status === "SUSPENDED" ? "hidden" : ""}`}>| </span>
                        {member?.status === "SUSPENDED" ? "Unsuspend" : "Suspend"}
                      </span>
                    ) : (
                      <span className="hidden"></span>
                    )}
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
      {dataBuatEvents && dataBuatEvents.length > 0 && (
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
              <button
                onClick={() => {
                  if (selectedEventId) {
                    handleStatus(selectedEventId);
                  }
                }}
                className="px-12 py-2 bg-red-600 text-white rounded-lg">
                {isLoadingDelete ? `Loading...` : `Ya, Yakin`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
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

export default TableEvents;
