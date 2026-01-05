"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ArrowBack } from "@/components/Pengguna/icon/icon";
import AlertSuccses from "@/components/Succses/alert-succses";

const TambahHalaman: React.FC = () => {
  const [name, setname] = useState<string>("");
  const [url, seturl] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const isFormValid = name === "";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      const dataToSend: any = {
        name,
      };

      const response = await fetch(`/api/dataakun/role/create`, {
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
        <Link href={"/dashboard/akun/roleback-user"}>
          <div className="flex gap-2 items-center font-semibold text-[22px] text-black-2 mt-2">
            <ArrowBack />
            Tambah Halaman
          </div>
        </Link>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-8">
          {/* role dan status */}
          <div className="flex gap-4">
            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Nama Halaman</label>
              <input value={name} onChange={(e) => setname(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan Nama Role" />
            </div>

            <div className="w-full">
              <label className="block mb-2 text-sm font-semibold text-black-2">Nama URL</label>
              <input value={url} onChange={(e) => seturl(e.target.value)} type="text" className="border rounded-xl px-4 py-3 w-full outline-none placeholder:text-sm" placeholder="Masukkan URL" />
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

export default TambahHalaman;
