"use client";

import React, { useState } from "react";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import Link from "next/link";
import { Close } from "@/components/Pengguna/icon/icon";
import Image from "next/image";
import { useParams } from "next/navigation";

const DetailNasional = ({ detailPenggurus, searchParams }: { detailPenggurus: any; searchParams: { periode_id?: string; district_id?: string } }) => {
  const periode_id = searchParams.periode_id;
  const district_id = searchParams.district_id;
  const [isPopupOpenProfil, setIsPopupOpenProfil] = useState(false);
  const handleOpenPopup = () => setIsPopupOpenProfil(true);
  const handleClosePopup = () => setIsPopupOpenProfil(false);
  const [isPopupOpenGanti, setIsPopupOpenGanti] = useState(false);
  const [formData, setFormData] = useState({
    name: detailPenggurus?.user?.name || "",
    position: detailPenggurus?.position?.position_name || "",
    tugas: detailPenggurus?.specific_position?.specific_name || "",
    NIK: detailPenggurus?.NIK || "",
    phone: detailPenggurus?.user?.phone || "",
    email: detailPenggurus?.user?.email || "",
    address: detailPenggurus?.user?.profile?.full_address || "",
  });
  const handleOpenPopupGanti = () => setIsPopupOpenGanti(true);
  const handleClosePopupGanti = () => setIsPopupOpenGanti(false);

  // DELETE
  const params = useParams();
  const { id } = params;
  const [isPopupOpenDelete, setIsPopupOpenDelete] = useState(false);
  const handleOpenPopupDelete = () => setIsPopupOpenDelete(true);
  const handleClosePopupDelete = () => setIsPopupOpenDelete(false);
  const [isLoadingDelete, setIsLoadingDelete] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDelete = async () => {
    setIsLoadingDelete(true);
    try {
      const response = await fetch(`/api/kepengurusan/nasional/delete?id=${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        window.location.replace(`/dashboard/kepengurusan/district?periode_id=${periode_id}`);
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
      <div className="border rounded-2xl px-7 py-7 ">
        <Link href={`/dashboard/kepengurusan/district/table-district?periode_id=${periode_id}&district_id=${district_id}`}>
          <div className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10">
            <ArrowBack />
            Detail
          </div>
        </Link>

        <div className="border rounded-2xl px-7 py-4 flex flex-col gap-4 text-black-2">
          <div className="flex gap-7">
            <div className="w-50 font-semibold">Nama Lengkap</div>
            <div className="text-[#4A4D4F] uppercase">{detailPenggurus?.user?.name}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Foto Profil</div>
            <div onClick={handleOpenPopup} className="text-primary2 font-semibold cursor-pointer">
              Lihat Foto
            </div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Jabatan</div>
            <div className="text-[#4A4D4F]">{detailPenggurus?.position?.position_name}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">NIK</div>
            <div className="text-[#4A4D4F]">{detailPenggurus?.NIK}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Tugas Utama</div>
            <div className="text-[#4A4D4F]">{detailPenggurus?.specific_position?.specific_name}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Email</div>
            <div className="text-[#4A4D4F]">{detailPenggurus?.user?.email}</div>
          </div>

          <div className="flex gap-7">
            <div className="w-50 font-semibold">Telepon</div>
            <div className="text-[#4A4D4F]">{detailPenggurus?.user?.phone}</div>
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-5">
          <div className="bg-red-600 px-6 py-3 text-white rounded-lg">
            <button onClick={handleOpenPopupDelete}>Hapus</button>
          </div>
          {/* <div className="border border-primary2 px-6 py-3 text-primary2 rounded-lg">
            <button onClick={handleOpenPopupGanti}>Ganti</button>
          </div> */}

          <Link href={`/dashboard/kepengurusan/district/table-district?periode_id=${periode_id}&district_id=${district_id}`}>
            <div className="bg-primary2 text-white py-3 px-10 text-center rounded-lg cursor-pointer">
              <button>Kembali</button>
            </div>
          </Link>
        </div>
      </div>

      {isPopupOpenProfil && (
        <div className="fixed inset-0 flex items-center justify-center  bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white text-black-2 p-4 rounded-lg shadow-lg w-[400px]  xl:ms-55">
            <div className="flex justify-between items-center mb-7">
              <h2 className="text-[20px] font-medium ">Foto Profil</h2>

              <div onClick={handleClosePopup} className="cursor-pointer">
                <Close />
              </div>
            </div>

            <div className="flex justify-center">
              <img src={detailPenggurus?.user?.profile?.profile_url} alt="profil" width={150} height={100} />
            </div>
          </div>
        </div>
      )}

      {isPopupOpenGanti && (
        <div className="fixed inset-0 flex items-center justify-center bg-black-2 bg-opacity-70 z-999999">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-full ms-90 me-22">
            <div className="flex justify-between items-center ">
              <div onClick={handleClosePopupGanti} className="text-[24px] text-black-2 font-semibold flex gap-3 items-center mb-10 ">
                <div className="cursor-pointer">
                  <ArrowBack />
                </div>
                Ganti Kepengurusan
              </div>
            </div>

            <form className="flex flex-col gap-4 text-black-2">
              <div className="grid grid-cols-2 gap-4 ">
                <div>
                  <label className="font-medium">Nama Lengkap</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">NIK</label>
                  <input type="text" name="NIK" value={formData.NIK} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Jabatan</label>
                  <input type="text" name="position" value={formData.position} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Tugas/Jabatan Khusus</label>
                  <input type="text" name="tugas" value={formData.tugas} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Nomor Telepon</label>
                  <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
                <div>
                  <label className="font-medium">Email</label>
                  <input type="text" name="email" value={formData.email} onChange={handleInputChange} className="w-full py-2.5 px-3 border rounded-xl mt-1 outline-none" />
                </div>
              </div>
              <div>
                <label className="font-medium">Alamat Daerah</label>
                <textarea name="address" value={formData.address} onChange={handleInputChange} className="w-full p-2 border rounded-xl mt-1 outline-none" />
              </div>
              <div className="flex justify-end gap-4 mt-2">
                <button type="submit" className="bg-primary2 text-white px-12 py-2 rounded-lg">
                  Simpan
                </button>
              </div>
            </form>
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
              Apakah anda yakin <br /> ingin menghapus Kepengurusan ini ?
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
    </>
  );
};

export default DetailNasional;
