"use client";
import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { ArrowBack } from "../../Pengguna/icon/icon";
import Link from "next/link";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import AlertUpdateSuccses from "@/components/Succses/alert-succses-update";
import KomenForum from "./komenForum";

const DetailApproveForum = ({ detailApproveForum, dataKomen, currentPage, totalPages }: { detailApproveForum: any; dataKomen: any; currentPage: number; totalPages: number }) => {
  const [status, setStatus] = useState(detailApproveForum?.status === "aktif" ? "Aktif" : "Tidak Aktif");
  const [content, setContent] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSaveEnabled, setIsSaveEnabled] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const mediaSrc = detailApproveForum?.image_url.split("?i=")[0];

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const handleSelectOption = (value: string) => {
    setStatus(value);
    setIsDropdownOpen(false);
    setIsSaveEnabled(true);
  };

  const handleSendActivationLink = async () => {
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("status", status.toLowerCase());

      const response = await fetch(`/api/managementforum/approvetableforum/patch?id=${id}`, {
        method: "PATCH",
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

  useEffect(() => {
    // Jika konten forum berupa JSON, kita akan mengubahnya menjadi string HTML
    if (detailApproveForum?.content) {
      try {
        // Jika konten berupa objek JSON, ubah menjadi string HTML atau plain text
        const jsonContent = JSON.parse(detailApproveForum.content);
        setContent(jsonContent); // Menyimpan konten JSON dalam bentuk string
      } catch (error) {
        console.error("Error parsing content:", error);
        setContent("Konten tidak valid.");
      }
    }
  }, [detailApproveForum]);

  const handleChange = (value: string) => {
    // Memperbarui konten ketika pengguna mengedit
    setContent(value);
  };

  return (
    <>
      <section className="border rounded-3xl p-5">
        <div className="flex gap-2 items-center">
          <div>
            <Link href="/dashboard/forum">
              <ArrowBack />
            </Link>
          </div>

          <div className="text-black-2 text-[20px] font-medium">Detail Forum</div>
        </div>

        {/* ROW 1 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>ID</div>
            <div className="p-4 border rounded-xl">{detailApproveForum?.id_forum}</div>
          </div>

          <div className="w-full">
            <div>Nama Pengguna</div>
            <div className="p-4 border rounded-xl uppercase">{detailApproveForum?.nama_pengguna}</div>
          </div>

          <div className="w-full">
            <div>Judul Forum</div>
            <div className="p-4 border rounded-xl capitalize">{detailApproveForum?.judul_forum}</div>
          </div>

          <div className="w-full">
            <div>Kategori</div>
            <div className="p-4 border rounded-xl">{detailApproveForum?.kategori}</div>
          </div>
        </div>

        {/* ROW 2 */}
        <div className="mt-10 flex gap-4 text-[14px] text-black-2">
          <div className="w-full">
            <div>Tanggal dibuat</div>
            <div className="p-4 border rounded-xl">
              {new Date(detailApproveForum?.tanggal_dibuat).toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "numeric",
                year: "numeric",
              })}
            </div>
          </div>

          <div className="w-full">
            <div>Jabatan</div>
            <div className="p-4 border rounded-xl capitalize">{detailApproveForum?.jabatan}</div>
          </div>

          <div className="w-full">
            <div>Status</div>
            <div className="relative">
              <div className="p-4 border rounded-xl w-full cursor-pointer" onClick={toggleDropdown}>
                {status}
              </div>
              {isDropdownOpen && (
                <div className="absolute z-10 w-full mt-1 border rounded-xl bg-white">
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

        {/* DESKRIPSI */}
        <div className="mt-6 flex items-start gap-4 text-[14px] text-black-2 w-full ">
          <div className="font-semibold">Deskripsi</div>
          <p className="px-2 capitalize ">{detailApproveForum?.description}</p>
        </div>

        {/* Konten */}
        <div className="mt-3 flex items-start gap-4 text-[14px] text-black-2 w-full ">
          <div className="font-semibold">Isi Konten</div>
          <div className="-mt-2">
            <ReactQuill
              value={content} // Menampilkan konten dalam editor
              onChange={handleChange} // Mengambil perubahan dari editor
              theme="" // Tema editor
              readOnly={true} // Jika ingin hanya menampilkan, ubah ke true
            />
          </div>
        </div>

        <div className="mt-3 flex flex-col items-start gap-2 text-[14px] text-black-2 w-full ">
          <div className="font-semibold">Gambar</div>
          <img src={mediaSrc} className="rounded-xl border w-[450px] h-[300px]" alt="" />
        </div>

        <div className="mt-10 flex gap-4 justify-end">
          <Link href={`/dashboard/forum`}>
            <button className="border border-primary2 text-primary2 rounded-lg px-12 py-2">Batal</button>
          </Link>
          <button onClick={handleSendActivationLink} className={`rounded-lg px-12 py-2 ${isSaveEnabled ? "bg-primary2 text-white" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`} disabled={!isSaveEnabled}>
            {isLoading ? `Memperbarui` : `Simpan`}
          </button>
        </div>
      </section>

      {showPopup && <AlertUpdateSuccses />}

      {/* KOMENTAR VIDEO */}

      <KomenForum dataKomen={dataKomen} currentPage={currentPage} totalPages={totalPages} />
    </>
  );
};

export default DetailApproveForum;
