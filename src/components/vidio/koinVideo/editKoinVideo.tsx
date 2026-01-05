"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack, Close } from "@/components/Pengguna/icon/icon";
import AlertSuccses from "@/components/Succses/alert-succses";
import { DataListKoin } from "@/models/DataVideo";
import { useParams } from "next/navigation";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";

interface KoinVideo {
  detailKoinVideo: DataListKoin;
}

const DetailKoinVideo: React.FC<KoinVideo> = ({ detailKoinVideo }) => {
  const params = useParams();
  const { id } = params;
  const [name, setname] = useState<string>("");
  const [amount, setamount] = useState<string>("");
  const [price, setprice] = useState<string>("");
  const [status, setstatus] = useState<String>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: String) => {
    setstatus(value);
    setIsDropdownOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {};
      if (amount) {
        dataToSend.amount = amount;
      }
      if (status) {
        dataToSend.status = status;
      }
      if (name) {
        dataToSend.name = name;
      }
      if (price) {
        dataToSend.price = price;
      }

      const response = await fetch(`/api/dataKoinVideo/update?id=${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(dataToSend),
      });

      if (!response.ok) {
        const errorResponse = await response.json();

        throw new Error(errorResponse?.error);
      }
      setShowPopup(true);
    } catch (error: any) {
      console.error("Error sending data:", error);
    } finally {
      setIsLoading(false); // Hapus loading state
    }
  };

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/dataKoinVideo/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        window.location.replace("/dashboard/video/koin");
      } else {
        console.error("Error:", await response.json());
      }
    } catch (error) {
      console.error("Error delete event:", error);
    } finally {
      setIsLoadingDelete(false);
    }
  };
  return (
    <>
      <section className="px-4 py-4 border rounded-2xl">
        <Link href={"/dashboard/video/koin"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Edit Koin
          </div>
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          {/* Nama admin & Email */}
          <div className="flex gap-4 ">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Nama Paket</label>
              <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2" placeholder={detailKoinVideo?.name} />
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Jumlah Koin</label>
              <input
                value={amount}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setamount(value);
                  }
                }}
                type="text"
                className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2"
                placeholder={detailKoinVideo?.amount.toString()}
              />
            </div>
          </div>

          {/* jumlah dan status */}
          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Harga Koin (Rp)</label>
              <input
                value={price}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setprice(value);
                  }
                }}
                type="text"
                className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2"
                placeholder={detailKoinVideo?.price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}
              />
            </div>
            <div className="relative w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Pilih Status</label>
              <div className="mb-2 cursor-pointer border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm text-black-2" onClick={toggleDropdown}>
                {status === "AKTIF" ? "Aktif" : status === "TIDAK_AKTIF" ? "Tidak Aktif" : `${detailKoinVideo?.status}`}
              </div>
              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white">
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("AKTIF")}>
                    Aktif
                  </div>
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("TIDAK_AKTIF")}>
                    Tidak Aktif
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <div onClick={handleOpenPopupDelete} className={`px-5 py-2 rounded-lg bg-red-600 text-white cursor-pointer`}>
              <div>{isLoadingDelete ? `Loading...` : `Hapus`}</div>
            </div>
            <div className={`px-8 py-2 rounded-lg bg-primary2 text-white `}>
              <button type="submit">{isLoading ? `Menambahkan...` : `Simpan`}</button>
            </div>
          </div>
        </form>
      </section>
      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus Koin ini ?
            </h1>

            <div className="mt-6 flex justify-center gap-2">
              <button className="px-12 py-2 bg-red-600 text-white rounded-lg" onClick={handleDelete}>
                {isLoadingDelete ? `Menghapus` : `Ya, Hapus`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}
      {showPopup && <AlertUpdateSuccses />}
    </>
  );
};

export default DetailKoinVideo;
