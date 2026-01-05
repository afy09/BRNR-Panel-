"use client";
import React, { useState } from "react";
import { Search } from "../Pengguna/icon/icon";
import Link from "next/link";
import { useRouter } from "next/navigation";
import NoDataForum from "../no-data/noDataForum";
import ExportData from "./export";
import AlertSuccses from "../Succses/alert-succses";

const TableForum = ({ dataForum, current_page, total_page, dataCategory }: { dataForum: any[]; current_page: string; total_page: string; dataCategory: any[] }) => {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPopupOpenCategory, setIsPopupOpenCategory] = useState(false);
  const [name, setname] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const handleOpenPopup = () => setIsPopupOpenCategory(true);
  const handleClosePopup = () => setIsPopupOpenCategory(false);

  const isButtonDisabled = name === "";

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

  const handleCategoryChange = (categoryId: number | null) => {
    setSelectedCategory(categoryId);

    // Mengubah query params di URL
    const searchParams = new URLSearchParams(window.location.search);

    if (categoryId === null) {
      // Hapus kategori dari URL jika kategori dihapus
      searchParams.delete("category");
    } else {
      // Set kategori ke URL jika dipilih
      searchParams.set("category", categoryId.toString());
    }

    // Pindahkan query params yang telah diubah ke URL
    router.push(`${window.location.pathname}?${searchParams.toString()}`);
    setIsDropdownOpen(false); // Menutup dropdown setelah pemilihan
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      // Membuat objek FormData
      const formData = new FormData();
      formData.append("name", name);

      // Mengirim FormData ke backend
      const response = await fetch(`/api/managementforum/tambahkategori/create`, {
        method: "POST",
        body: formData,
      });
      if (response.ok) {
        setIsPopupOpenCategory(false);
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error saat mengirim data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="flex justify-between mt-10 mb-3">
        <div className="flex gap-4">
          <div className="p-3 w-[400px] outline-none border rounded-2xl flex gap-2 items-center">
            <label htmlFor="">
              <Search />
            </label>
            <input type="search" value={search} onChange={handleSearch} className="w-full outline-none  placeholder:text-[#9B9B9B] placeholder:text-[12px] text-[12px]" placeholder="Cari Informasi" />
          </div>

          <div className="relative">
            <button className="px-5 py-3 w-full border rounded-2xl text-center" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
              {selectedCategory ? dataCategory.find((cat) => cat.id === selectedCategory)?.name : "Pilih Kategori"}
            </button>

            {isDropdownOpen && (
              <ul className="absolute z-10 bg-white border rounded-lg shadow-lg mt-1 w-full h-[300px] overflow-auto">
                <li onClick={() => handleCategoryChange(null)} className="px-3 py-2 hover:bg-gray-100 cursor-pointer">
                  Semua
                </li>
                {dataCategory.map((category) => (
                  <li
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)} // Pilih kategori dan ubah URL
                    className="px-3 py-2 hover:bg-gray-100 cursor-pointer">
                    {category.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex gap-2">
          <div onClick={handleOpenPopup} className="text-sm text-primary2 border border-primary2 rounded-xl px-3 flex items-center cursor-pointer">
            <button>Tambah Kategori</button>
          </div>

          <ExportData data={dataForum} />
        </div>
      </div>

      <div className="w-full">
        {dataForum && dataForum.length > 0 ? (
          <table className="w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
              <tr>
                <th className="font-normal p-3">No</th>
                <th className="font-normal p-3">Judul Forum</th>
                <th className="font-normal p-3">Kategori</th>
                <th className="font-normal p-3">Tanggal di buat</th>
                <th className="font-normal p-3">Status</th>
                <th className="font-normal p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataForum.map((member, index) => (
                <tr key={member.id_forum} className="text-center text-black-2 text-[14px] border">
                  <td className="p-3 uppercase">{index + 1}</td>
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
                  <td className="p-3 capitalize ">
                    <p className={`${member.status === "aktif" ? "text-primary2  rounded-lg bg-green-100 " : member.status === "tidak aktif" ? "text-red-700 bg-red-100 rounded-lg" : ""}`}>{member.status}</p>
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
      {dataForum && dataForum.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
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

      {isPopupOpenCategory && (
        <div className="fixed inset-0 flex items-center justify-center  bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white text-black-2 p-4 rounded-lg shadow-lg w-[400px]  xl:ms-55">
            <h2 className="text-[23px] font-medium mb-7">Tambah Kategori</h2>
            <form onSubmit={handleSubmit}>
              <label className="block text-sm mb-2">Nama Kategori</label>
              <input type="text" placeholder="Masukkan nama kategori" className="w-full border px-3 py-2 rounded-md mb-4 outline-none placeholder:text-sm" value={name} onChange={(e) => setname(e.target.value)} />
              <div className="flex justify-between gap-3 mt-3">
                <button className="border border-primary2 text-primary2 px-8 py-2 rounded-md text-sm " onClick={handleClosePopup}>
                  Batal
                </button>
                <button type="submit" className={`bg-primary2 text-white w-full py-2 px-4 rounded-md ${isButtonDisabled ? "bg-slate-100 text-gray-200 cursor-not-allowed" : "hover:opacity-80"}`} disabled={isButtonDisabled}>
                  {isLoading ? `Menambahkan` : `Tambah`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TableForum;
