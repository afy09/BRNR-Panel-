"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack, Close } from "@/components/Pengguna/icon/icon";
import { DataListRole } from "@/models/DataAkun";
import { useParams } from "next/navigation";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";

interface DetailRoleProps {
  dataRole: DataListRole; // Sesuaikan dengan tipe data yang diharapkan
}

const DetailListRole: React.FC<DetailRoleProps> = ({ dataRole }) => {
  const [name, setname] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const params = useParams();
  const { id } = params;
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const isFormValid = name === "";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {
        name,
      };

      const response = await fetch(`/api/dataakun/role/update?id=${id}`, {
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
      const response = await fetch(`/api/dataakun/role/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        window.location.replace("/dashboard/akun/role");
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
        <Link href={"/dashboard/akun/role"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Edit Role
          </div>
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          {/* role dan status */}
          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Nama Role</label>
              <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2" placeholder={dataRole?.name} />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-5">
            <div className="bg-[#FF3B30] text-white px-6 py-2 text-center rounded-lg cursor-pointer" onClick={handleOpenPopupDelete}>
              Hapus
            </div>

            <div className={`px-5 py-2 rounded-lg ${!isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
              <button type="submit" disabled={isFormValid}>
                {isLoading ? `Menambahkan...` : `Simpan`}
              </button>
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
              Apakah anda yakin <br /> ingin menghapus Role ini ?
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

export default DetailListRole;
