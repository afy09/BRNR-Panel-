"use client";

import React, { useState } from "react";
import Papa from "papaparse";
import * as XLSX from "xlsx";
import AnimationSukses from "../icon/AnimationSukses.json";
import Lottie from "lottie-react";

const Import = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingCsv, setIsLoadingCsv] = useState(false);

  const handleOpenPopup = () => setShowImport(true);
  const handleClosePopup = () => setShowImport(false);

  const handleCSVUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsLoadingCsv(true);
    const file = event.target.files?.[0];
    if (!file) {
      alert("Harap pilih file CSV!");
      return;
    }

    try {
      // Parsing CSV menjadi array of objects
      const data = await parseCSVToJSON(file);

      // Kirim data menggunakan fetch
      const response = await fetch("/api/dataimportanggota/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data), // Kirim data dalam format JSON
      });

      if (response.ok) {
        setShowImport(false);
        setShowPopup(true);
      } else {
        alert("erorrr");
        console.error("Error saat mengirim data:", response.statusText);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoadingCsv(false);
    }
  };

  const parseCSVToJSON = (file: File): Promise<Array<{}>> => {
    return new Promise((resolve, reject) => {
      Papa.parse(file, {
        header: true, // Kolom pertama dianggap header
        skipEmptyLines: true, // Abaikan baris kosong
        complete: (results) => {
          try {
            // Map hasil parsing menjadi array of objects
            const rows = results.data.map((row: any) => ({
              name: row.name || "",
              phone: row.phone || "",
              email: row.email || "",
            }));

            resolve(rows);
          } catch (error) {
            reject(new Error("Error while converting CSV to JSON: " + error));
          }
        },
        error: (error) => reject(error),
      });
    });
  };

  const handleExcelUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsLoading(true);
    const file = event.target.files?.[0];
    if (!file) {
      alert("Harap pilih file Excel!");
      return;
    }

    try {
      // Baca file Excel dan parsing ke JSON
      const data = await parseExcelToJson(file);

      // Kirim data ke backend
      const response = await fetch("/api/dataimportanggota/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data), // Kirim data dalam format JSON
      });

      if (response.ok) {
        setShowImport(false);
        setShowPopup(true);
      } else {
        console.error("Gagal mengirim data:", response.statusText);
        alert(`Gagal mengunggah data: ${response.statusText}`);
      }
    } catch (error) {
      console.error("Terjadi kesalahan:", error);
      alert("Terjadi kesalahan saat memproses file. Pastikan file sesuai format!");
    } finally {
      setIsLoading(false);
    }
  };

  const parseExcelToJson = (file: File): Promise<Array<{ name: string; email: string; phone: string }>> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e) => {
        const arrayBuffer = e.target?.result as ArrayBuffer; // Gunakan ArrayBuffer
        const workbook = XLSX.read(arrayBuffer, { type: "array" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet);

        // Format data sesuai request body backend
        const formattedData = jsonData.map((row: any) => ({
          name: String(row.name || ""),
          email: String(row.email || ""),
          phone: String(row.phone || ""),
        }));

        resolve(formattedData);
      };

      reader.onerror = (error) => reject(error);
      reader.readAsArrayBuffer(file); // Gunakan readAsArrayBuffer untuk file Excel
    });
  };
  return (
    <>
      <div onClick={handleOpenPopup} className="text-sm text-white bg-primary2 rounded-xl px-10 flex items-center cursor-pointer">
        <button className="">Import</button>
      </div>

      {showImport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-999999">
          <div className="bg-white p-8 rounded-2xl text-center flex flex-col justify-center xl:ms-60">
            <div className="flex justify-center text-black-2 font-semibold text-[20px]">Daftar Melalui File</div>
            <div className="flex gap-2 items-start mt-2">
              <div className="w-5 h-5 flex justify-center text-white text-[13px] bg-yellow-500 rounded-full mt-1">i</div>
              <p className="text-black-2 text-[12px] text-start">
                <span className="text-yellow-500 text-[12px] italic">Peringatan: </span>
                File yang anda masukkan harus menyertakan <br /> beberapa kolom diantaranya <span className="font-semibold">name, phone, email</span>
              </p>
            </div>

            <div className="w-full">
              <label className="mt-4 px-4 py-2 border border-primary2 text-primary2 w-full rounded-xl flex justify-center items-center cursor-pointer">
                {isLoadingCsv ? `Mengirim...` : `CSV`}
                <input type="file" accept=".csv" onChange={handleCSVUpload} className="hidden" />
              </label>
            </div>

            <div className="w-full">
              <label className="mt-4 px-4 py-2 border border-primary2 text-primary2 w-full rounded-xl flex justify-center items-center cursor-pointer">
                {isLoading ? `Mengirim...` : `Excel`}
                <input type="file" accept=".xlsx, .xls" onChange={handleExcelUpload} className="hidden" />
              </label>
            </div>

            <div className="w-full">
              <button className="mt-4 px-4 py-2 bg-primary2 text-white w-full rounded-xl" onClick={handleClosePopup}>
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-999999">
          <div className="bg-white p-8 rounded-2xl text-center flex flex-col justify-center  xl:ms-60">
            <div className=" flex justify-center -mt-14">
              <Lottie className="w-60 h-60" animationData={AnimationSukses} loop={false} />
            </div>
            <p className="text-black-2 font-semibold text-lg -mt-12">Berhasil Mengirim Data </p>
            <div className="w-full">
              <button className="mt-4 px-4 py-2 border border-primary2 text-primary2 w-full rounded-xl " onClick={() => window.location.reload()}>
                Lanjut
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Import;
