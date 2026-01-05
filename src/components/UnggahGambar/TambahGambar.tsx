"use client";
import React, { useState, useEffect } from "react";
import { ArrowBack } from "../Pengguna/icon/icon";
import Link from "next/link";
import { DataProvinsi } from "@/models/DataKepengurusan";
import Image from "next/image";
import { FileUploadIcon } from "hugeicons-react";
import AlertSuccses from "../Succses/alert-succses";
import { useAdmin } from "@/app/context/dataadmin/store";

interface PageForumProps {
  dataProvinsi: DataProvinsi[];
}
interface ImageFile extends File {
  preview: string;
}

const TambahGambar: React.FC<PageForumProps> = ({ dataProvinsi }) => {
  const { dataAdmin } = useAdmin();
  const [title, settitle] = useState<string>("");
  const [images, setImages] = useState<ImageFile[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    if (dataAdmin?.kepengurusan?.name) {
      settitle(`Image ${dataAdmin.kepengurusan.name}`);
    }
  }, [dataAdmin]);

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event.target.files) return;
    const files = Array.from(event.target.files);
    const newFiles = files.map((file) => Object.assign(file, { preview: URL.createObjectURL(file) }));
    setImages((prev) => [...prev, ...newFiles]);
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setImages((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      images.forEach((file) => {
        formData.append("media", file);
      });

      const response = await fetch(`/api/uploadimage/create`, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setShowPopup(true);
      }
    } catch (error) {
      console.error("Error uploading data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="border rounded-xl px-6 py-7">
        <Link href={"/dashboard/unggah-gambar"}>
          <div className="flex items-center gap-2 mb-6 text-black-2 font-medium text-xl">
            <ArrowBack />
            Unggah Gambar
          </div>
        </Link>

        <form onSubmit={handleSubmit}>
          {/* UPLOAD IMGAE */}
          <div className="mt-5">
            <div className="text-red-600 font-medium">Unggah Gambar / Video</div>
            <label className="border-2 border-dashed border-primary2 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer ">
              <span className="text-primary2 mb-2 ">
                <Image width={50} height={50} src={"/images/icon/upload-image.svg"} alt="kosong" className="flex justify-center content-center" />
              </span>
              <span className="text-black-2 text-sm font-semibold">Unggah file JPG, PNG, JPEG, PDF, atau MP4</span>
              <span className="text-sm text-gray-300 mt-2">- Atau -</span>
              <span className="border border-primary2 text-primary2 text-sm font-semibold mt-2 px-3 py-2 rounded-lg hover:bg-green-50">Cari File</span>
              <input type="file" accept="image/png, image/jpeg, image/jpg, video/mp4" multiple className="hidden" onChange={handleUpload} />
            </label>
            <div className="text-gray-600 font-light text-[14px]">Ukuran File Maksimal 1MB</div>

            {/* Preview Gambar */}
            <div className="mt-4 flex gap-5 flex-wrap">
              {images.map((file, index) => (
                <div key={index} className="relative w-32 h-32 rounded-lg overflow-hidden">
                  <button className="absolute top-1 left-1 border border-red-600 text-red-600 rounded-full w-5 h-5 flex items-center justify-center text-xs z-50" onClick={() => handleRemoveImage(index)}>
                    ✕
                  </button>

                  {file.type.startsWith("video/") ? (
                    <video src={file.preview} className="w-full h-full object-cover rounded-lg" controls />
                  ) : (
                    <Image src={file.preview} alt={`Upload preview ${index}`} layout="fill" objectFit="cover" className="rounded-lg" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* BUTTON */}
          <div className="flex justify-end gap-3 mt-6">
            <Link href={"/dashboard/unggah-gambar"}>
              <button className="border border-primary2 text-primary2 px-6 py-2 rounded-lg">Batal</button>
            </Link>
            <button type="submit" className="bg-primary2 text-white px-6 py-2 rounded-lg">
              {isLoading ? "Mengunggah..." : "Simpan"}
            </button>
          </div>
        </form>
      </section>

      {showPopup && <AlertSuccses />}
    </>
  );
};

export default TambahGambar;
