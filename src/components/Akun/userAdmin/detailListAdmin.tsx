"use client";
import React, { useState } from "react";
import { ArrowBack, Close } from "@/components/Pengguna/icon/icon";
import { DataListRole, ItemsDataListAkunAdmin } from "@/models/DataAkun";
import Link from "next/link";
import { useParams } from "next/navigation";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";
import { stat } from "fs";

interface dataListAdminprops {
  detailListAdmin: ItemsDataListAkunAdmin;
  dataRole: DataListRole[];
}

const DetailListAdmin: React.FC<dataListAdminprops> = ({ detailListAdmin, dataRole }) => {
  const [name, setname] = useState<string>("");
  const [email, setemail] = useState<string>("");
  const [role_id, setrole_id] = useState<string>("");
  const [status, setstatus] = useState(Boolean);
  const params = useParams();
  const { id } = params;
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropdownOpenRegional, setDropdownOpenRegional] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: boolean) => {
    setstatus(value);
    setIsDropdownOpen(false);
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {
        status: Boolean(status),
      };

      if (role_id) {
        dataToSend.role_id = role_id;
      }
      if (name) {
        dataToSend.name = name;
      }
      if (email) {
        dataToSend.email = email;
      }

      const response = await fetch(`/api/dataakun/userAdmin/update?id=${id}`, {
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
      const response = await fetch(`/api/dataakun/userAdmin/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        window.location.replace("/dashboard/akun/user-admin");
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
      <div className="px-4 py-4 border rounded-2xl">
        <Link href={"/dashboard/akun/user-admin"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Edit Pengguna Admin
          </div>
        </Link>

        <form onSubmit={handleSubmit}>
          <div className="flex flex-col gap-4 mt-8">
            <div className="flex gap-4 ">
              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Nama User Admin</label>
                <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2 cursor-pointer" placeholder={detailListAdmin?.name} />
              </div>

              <div className="w-full">
                <label className="block mb-2 text-sm font-semibold text-black-2">Email</label>
                <input value={email} onChange={(e) => setemail(e.target.value)} type="email" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-black-2 cursor-pointer" placeholder={detailListAdmin?.email} />
              </div>
            </div>
          </div>

          {/* role dan status */}
          <div className="flex gap-4 mt-4">
            <div className="relative w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Jenis Role</label>
              <div className="mb-2 cursor-pointer border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" onClick={() => setDropdownOpenRegional(!dropdownOpenRegional)}>
                <span className="w-[220px] truncate text-black-2">{role_id ? dataRole.find((dataRole: any) => dataRole?.id === role_id)?.name || `Pilih Status` : `${detailListAdmin?.role?.name}`}</span>
              </div>

              {dropdownOpenRegional && (
                <ul className="absolute top-full left-0 mt-2 w-full  bg-white border border-gray-300 rounded shadow-md max-h-90 overflow-y-auto z-10">
                  {dataRole
                    .filter((_: any, index: number) => index === 0 || index === 2) // Filter hanya index 0 dan 2
                    .map((dataListRole: any, index: number) => (
                      <li
                        key={dataListRole?.id}
                        onClick={() => {
                          setrole_id(dataListRole?.id);
                          setDropdownOpenRegional(false);
                        }}
                        className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                        {dataListRole.name}
                      </li>
                    ))}
                </ul>
              )}
            </div>

            <div className="relative w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Pilih Status</label>
              <div className="mb-2 cursor-pointer border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" onClick={toggleDropdown}>
                {status === false ? "Tidak Aktif" : status === true ? "Aktif" : "Pilih Status"}
              </div>
              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white">
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption(true)}>
                    Aktif
                  </div>
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption(false)}>
                    Tidak Aktif
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* BUTTON */}
          <div className="flex justify-end gap-3 mt-6">
            <div className="bg-[#FF3B30] text-white px-6 py-2 text-center rounded-lg cursor-pointer" onClick={handleOpenPopupDelete}>
              Hapus
            </div>
            <div className="bg-primary2 text-white px-6 py-2 rounded-lg">
              <button type="submit">{isLoading ? "Mengunggah..." : "Simpan"}</button>
            </div>
          </div>
        </form>
      </div>

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus Pengguna Admin ini ?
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

export default DetailListAdmin;
