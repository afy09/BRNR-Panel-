"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowBack, Close } from "@/components/Pengguna/icon/icon";
import AlertDelete from "@/components/Succses/alert-delete-all";
import AlertUpdateSuccses from "../Succses/alert-succses-update";

interface EditMaintenanceProps {
  data: {
    id: number;
    judul_maintenance: string;
    startTime: string;
    endTime: string;
    description: string;
    status: string;
  };
  onClose: () => void;
}

const EditMaintenance: React.FC<EditMaintenanceProps> = ({ data, onClose }) => {
  const [judul_maintenance, setjudul_maintenance] = useState<string>("");
  const [startTime, setstartTime] = useState<string>("");
  const [endTime, setendTime] = useState<string>("");
  const [description, setdescription] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  // status
  const [status, setstatus] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  //DELETE
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);

  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: string) => {
    setstatus(value);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    if (data?.startTime) {
      const date = new Date(data.startTime);
      const formattedDate = date.toISOString().slice(0, 16);
      setstartTime(formattedDate);
    }
  }, [data?.startTime]);

  useEffect(() => {
    if (data?.endTime) {
      const date = new Date(data.endTime);
      const formattedDate = date.toISOString().slice(0, 16);
      setendTime(formattedDate);
    }
  }, [data?.endTime]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      // Buat objek data yang akan dikirim
      const dataToSend: any = {
        judul_maintenance,
        startTime,
        endTime,
        description,
        status,
      };

      // Hapus field yang kosong atau tidak terisi
      const filteredDataToSend = Object.keys(dataToSend).reduce((acc, key) => {
        if (dataToSend[key] != null && dataToSend[key] !== "") {
          acc[key] = dataToSend[key];
        }
        return acc;
      }, {} as any);

      // Kirim data ke backend
      const response = await fetch(`/api/datamaintenance/update?id=${data.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(filteredDataToSend), // Kirim hanya field yang terisi
      });

      if (!response.ok) {
        const errorResponse = await response.json();
        throw new Error(errorResponse?.error);
      }

      setShowPopup(true); // Tampilkan popup jika berhasil
    } catch (error: any) {
      console.error("Error sending data:", error);
    } finally {
      setIsLoading(false); // Hentikan loading state
    }
  };

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/datamaintenance/delete?id=${data?.id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setIsPopupOpenDelete(false);
        setShowPopupDelete(true);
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
      <section className="fixed top-0 left-0 w-full h-full bg-white flex justify-center items-center">
        <div className="bg-white p-6 rounded-xl w-full  ms-70 me-5 border mt-20 overflow-y-auto">
          <div onClick={onClose} className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2 cursor-pointer">
            <ArrowBack />
            Edit Maintenance
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8 max-h-[330px] ">
            <div className="flex gap-4">
              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Judul Maintenance</label>
                <input
                  value={judul_maintenance}
                  onChange={(e) => setjudul_maintenance(e.target.value)}
                  type="text"
                  className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2"
                  placeholder={data?.judul_maintenance}
                />
              </div>

              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Status Maintenance</label>
                <div className="relative">
                  <div className="px-4 py-3 border rounded-xl w-full cursor-pointer text-black-2" onClick={toggleDropdown}>
                    {status === "Aktif" ? "Aktif" : status === "Tidak Aktif" ? "Tidak Aktif" : data?.status}
                  </div>
                  {isDropdownOpen && (
                    <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white ">
                      <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("Aktif")}>
                        Aktif
                      </div>
                      <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption("Tidak Aktif")}>
                        Tidak Aktif
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Tanggal & Waktu Mulai</label>
                <input value={startTime} onChange={(e) => setstartTime(e.target.value)} type="datetime-local" className="border rounded-xl px-4 py-3 w-full outline-none  text-black-2 " placeholder={data?.startTime} />
              </div>

              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Tanggal & Waktu Selesai</label>
                <input value={endTime} onChange={(e) => setendTime(e.target.value)} type="datetime-local" className="border rounded-xl px-4 py-3 w-full outline-none text-black-2" placeholder={data?.endTime} />
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Deskripsi</label>
                <textarea value={description} onChange={(e) => setdescription(e.target.value)} rows={4} className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2" placeholder={data?.description} />
              </div>
            </div>

            <div className="flex justify-end gap-3 my-5">
              <div onClick={handleOpenPopupDelete} className={`px-5 py-2 rounded-lg bg-red-700 text-white cursor-pointer`}>
                <div>{isLoadingDelete ? `Loading...` : `Hapus`}</div>
              </div>
              <div className={`px-5 py-2 rounded-lg bg-primary2 text-white`}>
                <button type="submit">{isLoading ? `Loading...` : `Simpan`}</button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus Maintenance ini ?
            </h1>

            <div className="mt-6 flex justify-center gap-2">
              <button className="px-12 py-2 bg-red-600 text-white rounded-lg" onClick={handleDelete}>
                {isLoadingDelete ? `Menghapus` : `Hapus`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}
      {showPopupDelete && <AlertDelete />}
      {showPopup && <AlertUpdateSuccses />}
    </>
  );
};

export default EditMaintenance;
