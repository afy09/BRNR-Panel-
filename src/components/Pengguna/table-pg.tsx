"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Close, Search } from "./icon/icon";
import NoData from "../no-data/noData";
import ExportData from "./export";
import AlertUpdateSuccses from "../Succses/alert-succses-update";

const TablePg = ({ dataAnggota, currentPage, totalPage }: { dataAnggota: any[]; currentPage: number; totalPage: number }) => {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const [isPopupOpenSuspen, setIsPopupOpenSuspen] = useState(false);
  const handleOpenPopupDelete = (id: string) => {
    setSelectedUserId(id);
    setIsPopupOpenSuspen(true);
  };
  const handleClosePopupDelete = () => setIsPopupOpenSuspen(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [showPopupSuspend, setShowPopupSuspend] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [suspendReason, setSuspendReason] = useState("");
  const currentUserStatus = dataAnggota.find((user) => user.id === selectedUserId)?.user_status?.status_name;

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

  const handleStatus = async (e: React.FormEvent, id: string, reason: string) => {
    e.preventDefault();
    setIsLoadingDelete(true);
    try {
      const currentEvent = dataAnggota.find((user) => user.id === id);
      if (!currentEvent) {
        alert("User tidak ditemukan.");
        return;
      }

      const newStatus = currentEvent.user_status?.status_name !== "Ditangguhkan" ? 3 : 1;
      const requestBody = reason ? { status: newStatus, reason } : { status: newStatus };
      const response = await fetch(`/api/datapengguna/detailpengguna/updateSuspend?id=${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      if (response.ok) {
        setShowPopupSuspend(true);
      } else {
        alert("Gagal memperbarui status. Coba lagi.");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Terjadi kesalahan. Coba lagi.");
    } finally {
      setIsLoadingDelete(false);
      setIsPopupOpenSuspen(false);
      setSuspendReason(""); // Reset input setelah submit
    }
  };

  return (
    <>
      <div className="flex justify-between mt-10 mb-3">
        <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
          <label>
            <Search />
          </label>
          <input type="search" value={search} onChange={handleSearch} className="w-full outline-none placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
        </div>

        <ExportData data={dataAnggota} />
      </div>

      <div className="w-full">
        {dataAnggota && dataAnggota.length > 0 ? (
          <table className="w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
              <tr>
                <th className="font-normal p-3">No</th>
                <th className="font-normal p-3">Nama</th>
                <th className="font-normal p-3">Nomor Telepon</th>
                <th className="font-normal p-3">Email</th>
                <th className="font-normal p-3">Jabatan</th>
                <th className="font-normal p-3">Status</th>
                <th className="font-normal p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataAnggota.map((member, index) => (
                <tr key={member.id} className="text-center text-black-2 text-[13px] border">
                  <td className="p-3 uppercase">{index + 1}</td>
                  <td className="p-3 uppercase">{member.name}</td>
                  <td className="p-3">{member.phone}</td>
                  <td className="p-3">{member.email}</td>
                  <td className="p-3 capitalize">{member.position?.position_name}</td>
                  <td className="p-3 capitalize">
                    <p
                      className={`rounded-lg ${member.user_status?.status_name === "Terverifikasi" ? "text-primary2 rounded-lg bg-green-100 " : member.user_status?.status_name === "Diblokir" || member.user_status?.status_name === "Ditangguhkan" ? "text-red-700 bg-red-100 " : member.user_status?.status_name === "Belum Diverifikasi" ? "text-yellow-700 bg-yellow-100" : ""}`}>
                      {member.user_status?.status_name}
                    </p>
                  </td>
                  <td className="p-3 flex gap-2 justify-center">
                    <Link href={`/dashboard/pengguna/detailanggota/${member.id}`}>
                      <span className="text-primary2">Detail</span>
                    </Link>
                    <span>|</span>
                    <span className="text-[#FF3B30] cursor-pointer" onClick={() => handleOpenPopupDelete(member.id)}>
                      {member.user_status?.status_name === "Ditangguhkan" ? "Unsuspend" : "Suspend"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <NoData />
        )}
      </div>

      {/* Pagination */}
      {dataAnggota && dataAnggota.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            className={`px-4 py-2 mx-1 rounded ${currentPage <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>
          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${currentPage} of ${totalPage}`}</span>
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage >= totalPage}
            className={`px-4 py-2 mx-1 rounded  ${currentPage >= totalPage ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}

      {isPopupOpenSuspen && selectedUserId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-4 rounded-lg shadow-lg ms-90 me-22">
            <h1 className="text-black-2 font-medium text-xl text-center">
              Apakah anda yakin ingin {currentUserStatus === "Ditangguhkan" ? "mengaktifkan" : "menangguhkan"} <br /> akun ini?
            </h1>
            <p className="text-sm text-gray-400 font-light mt-3 text-center">
              Semua data, termasuk riwayat aktivitas, unggahan, dan <br /> informasi profil, akan {currentUserStatus === "Ditangguhkan" ? "dipulihkan" : "ditangguhkan"}.
            </p>

            <form className="mt-8" onSubmit={(e) => handleStatus(e, selectedUserId, suspendReason)}>
              {/* Hanya tampilkan input alasan jika status bukan "Suspended" */}
              {currentUserStatus !== "Ditangguhkan" && (
                <div className="flex flex-col gap-1">
                  <label className="text-black-2 font-medium text-sm">Alasan Penangguhan</label>
                  <input type="text" className="p-3 border rounded-lg text-black-2 placeholder:text-gray-300 outline-none text-sm" value={suspendReason} onChange={(e) => setSuspendReason(e.target.value)} />
                </div>
              )}

              <div className="mt-6 flex justify-center gap-2 w-full">
                <button type="button" className="px-12 py-2 w-full border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                  Batal
                </button>
                <button type="submit" className="px-12 py-2 w-full bg-primary2 text-white rounded-lg">
                  {isLoadingDelete ? "Loading..." : currentUserStatus === "Ditangguhkan" ? "Unsuspend" : "Tangguhkan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPopupSuspend && <AlertUpdateSuccses />}
    </>
  );
};

export default TablePg;
