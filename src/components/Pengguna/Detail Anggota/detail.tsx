"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { ArrowBack, Close } from "../icon/icon";
import Image from "next/image";
import Link from "next/link";
import "./style.css";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";
import AlertDeleteAkun from "@/components/Succses/alert-delete-akun";

const DetailAnggotaAktif = ({ detailPengguna }: { detailPengguna: any }) => {
  const [id_status_anggota, setid_status_anggota] = useState(Number);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSaveEnabled, setIsSaveEnabled] = useState(false);
  const [isKTAPopupVisible, setIsKTAPopupVisible] = useState(false);
  const [isKTPPopupVisible, setIsKTPPopupVisible] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();

  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [showPopupDelete, setShowPopupDelete] = useState(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: number) => {
    setid_status_anggota(value);
    setIsDropdownOpen(false);
    setIsSaveEnabled(true);
  };

  const handleSendActivationLink = async (id: number) => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("id_status_anggota", id_status_anggota.toString());

      const response = await fetch(`/api/datapengguna/detailpengguna/update?id=${id}`, {
        method: "PUT",
        body: formData,
      });

      if (response.ok) {
        setShowPopup(true);
      } else {
        alert("Failed to send activation link. Please try again.");
      }
    } catch (error) {
      console.error("Error sending activation link:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/datapengguna/hapusakun?id=${id}`, {
        method: "POST",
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
      <section className="border rounded-3xl p-5 ">
        <div className="flex gap-2 items-center">
          <div className="">
            <Link href="/dashboard/pengguna">
              <ArrowBack />
            </Link>
          </div>

          <div className="text-black-2 text-[20px] font-medium">Detail Pengguna</div>
        </div>

        {/* PHOTO PROFILE */}
        <div className="rounded-full border w-[96px] h-[96px] flex justify-center items-center  overflow-hidden mt-10">
          {detailPengguna.profile_url ? <img src={detailPengguna.profile_url} alt="Profile" className="object-cover w-full h-full" /> : <Image className="object-cover" src="/images/user/user.svg" alt="logo" width={100} height={100} />}
        </div>

        {/* ROW 1 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>ID</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.id}</div>
          </div>

          <div className="w-full">
            <div>NIK</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.ktp?.no_ktp}</div>
          </div>

          <div className="w-full">
            <div>Nama Lengkap</div>
            <div className="p-4 border rounded-xl uppercase">{detailPengguna?.name}</div>
          </div>

          <div className="w-full">
            <div>Nama Pengguna</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.username}</div>
          </div>
        </div>

        {/* ROW REFERER */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>Nama Profil</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.nama_profile}</div>
          </div>
          <div className="w-full">
            <div>Nama Referrer</div>
            <div className="p-4 border rounded-xl uppercase">{detailPengguna?.referredBy?.name || "-"}</div>
          </div>

          <div className="w-full">
            <div>Jabatan Referrer</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.referredBy?.position || "-"}</div>
          </div>

          <div className="w-full">
            <div>Nomor KTAD Referrer</div>
            <div className="p-4 border rounded-xl capitalize">{detailPengguna?.referredBy?.membership_number || "-"}</div>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>Email</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.email}</div>
          </div>

          <div className="w-full">
            <div>Nomor Telepon</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.phone}</div>
          </div>

          <div className="w-full">
            <div>Jabatan</div>
            <div className="p-4 border rounded-xl capitalize">{detailPengguna?.position?.position_name}</div>
          </div>
        </div>

        {/* ROW 3 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>Agama</div>
            <div className="p-4 border rounded-xl capitalize">{detailPengguna?.religion?.religion_name}</div>
          </div>

          <div className="w-full">
            <div>Status Pernikahan</div>
            <div className="p-4 border rounded-xl capitalize ">{detailPengguna?.marital_status?.status_name}</div>
          </div>

          <div className="w-full">
            <div>Status</div>
            {/* <div className="p-4 border rounded-xl ">{detailPengguna?.id_status_anggota}</div> */}
            <div className="relative">
              <div className="p-4 border rounded-xl w-full cursor-pointer" onClick={toggleDropdown}>
                {id_status_anggota === 1
                  ? "Terverifikasi"
                  : id_status_anggota === 2
                    ? "Belum Diverifikasi"
                    : id_status_anggota === 3
                      ? "Ditangguhkan"
                      : id_status_anggota === 4
                        ? "Diblokir"
                        : detailPengguna?.user_status?.id === 1
                          ? "Terverifikasi"
                          : detailPengguna?.user_status?.id === 2
                            ? "Belum Diverifikasi"
                            : detailPengguna?.user_status?.id === 3
                              ? "Ditangguhkan"
                              : detailPengguna?.user_status?.id === 4
                                ? "Diblokir"
                                : "Status Tidak Diketahui"}
              </div>
              {/* {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white">
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption(1)}>
                    Terverifikasi
                  </div>
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption(2)}>
                    Belum Diverifikasi
                  </div>
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption(3)}>
                    Ditangguhkan
                  </div>
                  <div className="p-4 hover:bg-gray-100 cursor-pointer" onClick={() => handleSelectOption(4)}>
                    Diblokir
                  </div>
                </div>
              )} */}
            </div>
          </div>
        </div>

        {/* ROW 4 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>Tanggal Bergabung</div>
            <div className="p-4 border rounded-xl ">
              {new Date(detailPengguna?.createdAt).toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "numeric",
                year: "numeric",
              })}
            </div>
          </div>

          {/* <div className="w-full">
            <div>Direkomendasikan Oleh</div>
            <div className="p-4 border rounded-xl uppercase">{detailPengguna?.referrer?.name}</div>
          </div> */}

          <div className="w-full">
            <div>Jumlah Tanggungan Anak</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.number_of_children + " Anak" || "-"} </div>
          </div>

          <div className="w-full">
            <div>KTA</div>
            <div onClick={() => setIsKTAPopupVisible(true)} className="p-4 border rounded-xl cursor-pointer text-primary2 font-semibold underline">
              Lihat KTA
            </div>
          </div>

          <div className="w-full">
            <div>KTP</div>
            <div onClick={() => setIsKTPPopupVisible(true)} className="p-4 border rounded-xl cursor-pointer text-primary2 font-semibold underline">
              Lihat KTP
            </div>
          </div>
        </div>

        {/* ROW 5 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>Alamat Daerah</div>
            <div className="p-4 border rounded-xl ">{detailPengguna?.full_address}</div>
          </div>
        </div>

        <div className="mt-10 flex gap-4 justify-end">
          <button className="border bg-red-700 text-white rounded-lg px-12 py-2" onClick={handleOpenPopupDelete}>
            Hapus
          </button>
          <Link href={`/dashboard/pengguna`}>
            <button className="border border-primary2 text-primary2 rounded-lg px-12 py-2">Batal</button>
          </Link>
          <button onClick={() => handleSendActivationLink(detailPengguna?.id)} className={`rounded-lg px-12 py-2 ${isSaveEnabled ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} disabled={!isSaveEnabled}>
            {isLoading ? `Memperbarui` : `Simpan`}
          </button>
        </div>
      </section>

      {isKTAPopupVisible && (
        <div className="fixed inset-0 flex items-center justify-center  bg-black-2 bg-opacity-70 z-99999 ">
          <div className="bg-white p-6 rounded-xl  text-black-2 xl:ms-40">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-semibold">Kartu Anggota</h2>
              <button onClick={() => setIsKTAPopupVisible(false)} className="text-xl font-bold">
                <Close />
              </button>
            </div>
            <div className="bg-[#C2E6F5] px-13 py-5 rounded-lg shadow-[2px_2px_20px_10px_rgba(0,0,0,0.05)] card-kta m-3">
              <div className="flex justify-center ">
                <Image src="/images/logo/logo-perisai-ktad.svg" alt="logo" width={70} height={70} />
              </div>

              <div className="flex justify-center items-center w-full">
                <p className="mt-4 font-medium capitalize text-[19px] ">{detailPengguna?.name}</p>
              </div>
              <p className="mt-1 capitalize text-[14px] text-center">{detailPengguna?.position?.position_name}</p>
              <p className="text-[15px]  mt-1 font-normal text-[#4E4E4E] text-center">{detailPengguna?.membership_card?.membership_number}</p>
              <div className="flex justify-center mt-4 mx-17">
                <img className="w-full h-[80px]" src={detailPengguna?.membership_card?.barcode} alt="" />
              </div>
            </div>
          </div>
        </div>
      )}

      {isKTPPopupVisible && (
        <div className="fixed inset-0 flex items-center justify-center  bg-black-2 bg-opacity-70 z-99999 ">
          <div className="bg-white p-6 rounded-xl  text-black-2 xl:ms-40">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-semibold">Kartu Tanda Penduduk</h2>
              <button onClick={() => setIsKTPPopupVisible(false)} className="text-xl font-bold">
                <Close />
              </button>
            </div>

            <div className="flex justify-center m-3">
              <img
                width={400}
                height={400}
                src={`/api/get-ktp?image=${encodeURIComponent(detailPengguna?.ktp?.ktp_image)}`}
                alt="KTP"
                className="rounded-lg"
                onContextMenu={(e) => e.preventDefault()}
                onDragStart={(e) => e.preventDefault()}
              />
            </div>
          </div>
        </div>
      )}

      {isPopupOpenDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-8 rounded-2xl shadow-lg  ms-90 me-22">
            <div className="flex justify-end -mt-3 cursor-pointer" onClick={handleClosePopupDelete}>
              <Close />
            </div>
            <h1 className="text-black-2 font-medium text-xl text-center mt-3">
              Apakah anda yakin <br /> ingin menghapus Akun ini ?
            </h1>

            <div className="mt-6 flex justify-center gap-2">
              <button className="px-12 py-2 bg-red-600 text-white rounded-lg" onClick={handleDelete}>
                {isLoadingDelete ? `Loading....` : `Hapus`}
              </button>
              <button className="px-12 py-2 border border-primary2 text-primary2 rounded-lg" onClick={handleClosePopupDelete}>
                Tidak
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopupDelete && <AlertDeleteAkun />}
      {showPopup && <AlertUpdateSuccses />}
    </>
  );
};

export default DetailAnggotaAktif;
