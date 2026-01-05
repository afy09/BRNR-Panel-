"use client";
import React, { useState } from "react";
import NoDataImage from "../no-data/noDataImage";
import { IconEye, IconEyeOff } from "@/app/authentication/icons";
import AlertSuccses from "../Succses/alert-succses";
import AlertUpdateSuccses from "../Succses/alert-succses-update";
import { useAdmin } from "@/app/context/dataadmin/store";
import Link from "next/link";

const TableRinci = ({ dataRincian, dataPwRincian }: { dataRincian: any; dataPwRincian: any }) => {
  const { dataAdmin } = useAdmin();
  const [password, setPassword] = useState<string>("");
  const [kompirmasiPassword, setkompirmasiPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [showPopupPassword, setShowPopupPassword] = useState(false);
  const [isLoadingPassword, setIsLoadingPassword] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  // Regex untuk password yang valid
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[?=.*?[#?!@$%^&*-])[A-Za-z\d?=.*?[#?!@$%^&*-]{8,}$/;

  const handleTogglePasswordVisibility = () => setShowPassword((prevState) => !prevState);
  const handleToggleConfirmPasswordVisibility = () => setShowConfirmPassword((prevState) => !prevState);
  const isPasswordValid = passwordRegex.test(password);
  const isFormValid = password === "" || kompirmasiPassword === "" || password !== kompirmasiPassword || !isPasswordValid;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoadingPassword(true);
    try {
      // Membuat objek FormData
      const formData = new FormData();
      formData.append("password", password);
      formData.append("kompirmasiPassword", kompirmasiPassword);

      // Mengirim FormData ke backend
      const response = await fetch(`/api/datarincian/create`, {
        method: "POST",
        body: formData,
      });
      if (response.ok) {
        setShowPopupPassword(true);
      }
    } catch (error) {
      console.error("Error saat mengirim data:", error);
    } finally {
      setIsLoadingPassword(false);
    }
  };

  const handleUpdateSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoadingPassword(true);
    const id = dataPwRincian?.[0]?.id;
    try {
      // Membuat objek FormData
      const formData = new FormData();
      formData.append("password", password);
      formData.append("kompirmasiPassword", kompirmasiPassword);

      // Mengirim FormData ke backend
      const response = await fetch(`/api/datarincian/update?id=${id}`, {
        method: "PUT",
        body: formData,
      });
      if (response.ok) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error saat mengirim data:", error);
    } finally {
      setIsLoadingPassword(false);
    }
  };
  return (
    <>
      {(dataAdmin?.role?.name === "Keuangan" || (dataAdmin?.role?.name === "Admin Kepengurusan" && dataAdmin?.kepengurusan?.tingkat_kepengurusan_id === 1)) && (
        <div>
          <div className="flex justify-end mb-5" onClick={handleOpenPopupDelete}>
            <button className="text-sm text-white bg-primary2 rounded-xl px-5 py-4 flex items-center">{dataPwRincian?.length > 0 ? "Ubah Password" : "Buat Password"}</button>
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="w-full">
        {dataRincian && dataRincian.length > 0 ? (
          <table className="table-auto w-full">
            <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
              <tr>
                <th className="font-normal  p-3">No</th>
                <th className="font-normal  p-3">Penerima</th>
                <th className="font-normal  p-3">Jumlah</th>
                <th className="font-normal  p-3">Presentase</th>
                <th className="font-normal  p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dataRincian.map((items: any, index: any) => (
                <tr key={items.id} className={`text-center text-black-2 text-[14px] border`}>
                  <td className="p-3 capitalize">{index + 1}</td>
                  <td className="p-3 capitalize">{items?.to}</td>
                  <td className="p-3 capitalize">Rp. {items?.totalAmount}</td>
                  <td className="p-3">{items?.percentage?.toFixed(1)} %</td>
                  <td className="p-3">
                    <Link href={`/dashboard/rincian/detail/${items?.to}`}>Lihat Detail</Link>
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

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white px-4 py-4 rounded-lg shadow-lg  ms-90 me-22">
            <h1 className="text-black-2 font-medium text-xl text-start">{dataPwRincian?.length > 0 ? "Ubah Password" : "Buat Password"}</h1>

            <form className="my-5" onSubmit={dataPwRincian?.length > 0 ? handleUpdateSubmit : handleSubmit}>
              {/* Password & Konfirmasi Password */}
              <div className="flex flex-col w-full  ">
                <div className="w-full">
                  <label className="block mb-2 text-sm font-semibold text-black-2">Password</label>
                  <div className="relative mb-4">
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Masukan Password"
                      className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="button" className="absolute right-4 top-4" onClick={handleTogglePasswordVisibility}>
                      {showPassword ? <IconEye /> : <IconEyeOff />}
                    </button>
                  </div>

                  {/* Pesan error jika password tidak valid */}
                  {!isPasswordValid && password !== "" && (
                    <p className="text-red-500 -mt-4 mb-3 text-xs">
                      Password harus minimal 8 karakter, mengandung huruf besar, <br /> huruf kecil, angka, dan simbol.
                    </p>
                  )}
                </div>

                <div className="w-full">
                  <label className="block mb-2 text-sm font-semibold text-black-2">Konfirmasi Password</label>
                  <div className="relative mb-4">
                    <input
                      id="confirmPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="Masukkan Konfirmasi Password"
                      className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm"
                      value={kompirmasiPassword}
                      onChange={(e) => setkompirmasiPassword(e.target.value)}
                    />
                    <button type="button" className="absolute right-4 top-4" onClick={handleToggleConfirmPasswordVisibility}>
                      {showConfirmPassword ? <IconEye /> : <IconEyeOff />}
                    </button>
                  </div>

                  {/* Pesan error jika password dan konfirmasi tidak cocok */}
                  {password !== kompirmasiPassword && kompirmasiPassword !== "" && <p className="text-red-500 -mt-4 mb-3 text-xs">Password tidak cocok</p>}
                </div>
              </div>
              <div className="mt-6 flex justify-center gap-2">
                <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                  Batal
                </button>
                <button type="submit" className={`px-17 py-2 rounded-lg ${!isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
                  {isLoadingPassword ? `Loading ...` : `Simpan`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showPopupPassword && <AlertSuccses />}
      {showPopup && <AlertUpdateSuccses />}
    </>
  );
};

export default TableRinci;
