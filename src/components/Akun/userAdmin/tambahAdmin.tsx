"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import { IconEye, IconEyeOff } from "@/app/(auth)/icons";
import { DataListRole } from "@/models/DataAkun";
import AlertSuccses from "@/components/Succses/alert-succses";

interface PageAkunProps {
  dataListRole: DataListRole[];
}
const TambahAdmin: React.FC<PageAkunProps> = ({ dataListRole }) => {
  const [name, setname] = useState<string>("");
  const [email, setemail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [password_confirm, setpassword_confirm] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState<boolean>(false);
  const [dropdownOpenRegional, setDropdownOpenRegional] = useState(false);
  const [role_id, setrole_id] = useState<string>("");
  const [status, setstatus] = useState(Boolean);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Regex untuk password yang valid
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[?=.*?[#?!@$%^&*-])[A-Za-z\d?=.*?[#?!@$%^&*-]{8,}$/;
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const handleTogglePasswordVisibility = () => setShowPassword((prevState) => !prevState);
  const handleToggleConfirmPasswordVisibility = () => setShowConfirmPassword((prevState) => !prevState);
  const isPasswordValid = passwordRegex.test(password);
  const isFormValid = password === "" || password_confirm === "" || password !== password_confirm || !isPasswordValid;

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
        name,
        email,
        password,
        password_confirm,
        role_id: Number(role_id),
        status: Boolean(status),
      };

      const response = await fetch(`/api/dataakun/userAdmin/create`, {
        method: "POST",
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
  return (
    <>
      <section className="px-4 py-4 border rounded-2xl">
        <Link href={"/dashboard/akun/user-admin"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Tambah Pengguna Admin
          </div>
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          {/* Nama admin & Email */}
          <div className="flex gap-4 ">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Nama User Admin</label>
              <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Nama User Admin" />
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Email</label>
              <input value={email} onChange={(e) => setemail(e.target.value)} type="email" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Email" />
            </div>
          </div>

          {/* Password & Konfirmasi Password */}
          <div className="flex gap-4 ">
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
              {!isPasswordValid && password !== "" && <p className="text-red-500 -mt-4 mb-3 text-xs">Password harus minimal 8 karakter, mengandung huruf besar, huruf kecil, angka, dan simbol.</p>}
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Konfirmasi Password</label>
              <div className="relative mb-4">
                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Masukkan Konfirmasi Password"
                  className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm"
                  value={password_confirm}
                  onChange={(e) => setpassword_confirm(e.target.value)}
                />
                <button type="button" className="absolute right-4 top-4" onClick={handleToggleConfirmPasswordVisibility}>
                  {showConfirmPassword ? <IconEye /> : <IconEyeOff />}
                </button>
              </div>

              {/* Pesan error jika password dan konfirmasi tidak cocok */}
              {password !== password_confirm && password_confirm !== "" && <p className="text-red-500 -mt-4 mb-3 text-xs">Password tidak cocok</p>}
            </div>
          </div>

          {/* role dan status */}
          <div className="flex gap-4">
            <div className="relative w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Jenis Role</label>
              <div className="mb-2 cursor-pointer border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" onClick={() => setDropdownOpenRegional(!dropdownOpenRegional)}>
                <span className="w-[220px] truncate">{role_id ? dataListRole.find((dataListRole: any) => dataListRole?.id === role_id)?.name || "Pilih Role" : "Pilih Role"}</span>
              </div>

              {dropdownOpenRegional && (
                <ul className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-300 rounded shadow-md max-h-90 overflow-y-auto z-10">
                  {dataListRole
                    .filter((role: any) => role.name !== "Admin Kepengurusan" && role.name !== "Keuangan" && role.name !== "Administrator")
                    .map((role: any, index: number) => (
                      <li
                        key={role?.id}
                        onClick={() => {
                          setrole_id(role?.id);
                          setDropdownOpenRegional(false);
                        }}
                        className={`p-4 cursor-pointer ${index % 2 === 0 ? "bg-gray-200" : "bg-white"} hover:bg-gray-300`}>
                        {role.name}
                      </li>
                    ))}
                </ul>
              )}
            </div>

            <div className="relative w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Pilih Status</label>
              <div className="mb-2 cursor-pointer border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" onClick={toggleDropdown}>
                {status === true ? "Aktif" : status === false ? "Tidak Aktif" : "Pilih Status"}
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

          <div className="flex justify-end gap-3 mt-5">
            <div className={`px-5 py-2 rounded-lg ${!isFormValid ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}>
              <button type="submit" disabled={isFormValid}>
                {isLoading ? `Menambahkan...` : `Simpan`}
              </button>
            </div>
          </div>
        </form>
      </section>

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TambahAdmin;
