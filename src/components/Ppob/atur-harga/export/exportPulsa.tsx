"use client";
import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";
import { useRouter, useSearchParams } from "next/navigation";

const ExportData = ({ data, total_data }: { data: any[]; total_data: number }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [exportFormat, setExportFormat] = useState<string | null>(null);
  const [exportLimit, setExportLimit] = useState<string>("");
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleExport = (format: string) => {
    setExportFormat(format);
    setIsModalOpen(true); // Open modal input
    setIsDropdownOpen(false); // Close dropdown
  };

  const handleSubmitExport = () => {
    const limit = exportLimit || total_data.toString();
    const page = searchParams.get("page") || "1";
    const search = searchParams.get("search") || "";

    // Navigasi ulang ke server component dengan query baru
    const query = new URLSearchParams({ page, limit, search }).toString();
    router.push(`?${query}#export-${exportFormat}`); // Tambahkan anchor agar client tahu trigger export
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash;
      if (hash.startsWith("#export-")) {
        const format = hash.replace("#export-", "");
        switch (format) {
          case "PDF":
            exportToPDF(data);
            break;
          case "Print":
            exportToPrint();
            break;
          case "Excel":
            exportToExcel(data);
            break;
          case "CSV":
            exportToCSV(data);
            break;
        }
        // Hapus hash agar tidak retrigger saat navigate lain kali
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
    }
  }, [data]);

  ////   EXPORT PDF  ////
  const exportToPDF = (data: any[]) => {
    const { jsPDF } = require("jspdf");
    require("jspdf-autotable");

    const doc = new jsPDF();
    const tableData = data.map((item, index) => [index + 1, item.operatorName, item.description, item.value?.toLocaleString(), item.hargaModel?.toLocaleString(), item.hargaJual?.toLocaleString(), item.margin?.toLocaleString()]);

    doc.text("Data Atur Harga Pulsa", 14, 10);
    doc.autoTable({
      head: [["No", "Nama Provider", "Deskripsi", "Nominal Pulsa", "Harga Modal (Rp)", "Harga Jual (Rp)", "Margin (Rp)"]],
      body: tableData,
    });

    doc.save("data_atur_harga_pulsa_BRNR.pdf");
  };

  ////   EXPORT PRINT  ////
  const exportToPrint = () => {
    const printContent = data
      .map(
        (item, index) =>
          `<tr>
            <td>${index + 1}</td>
            <td style="text-transform: capitalize;">${item.operatorName}</td>
            <td>${item.description}</td>
            <td>${item.value?.toLocaleString()}</td>
            <td>${item.hargaModel?.toLocaleString()}</td>
            <td>${item.hargaJual?.toLocaleString()}</td>
            <td>${item.margin?.toLocaleString()}</td>
          </tr>`
      )
      .join("");

    const newWindow = window.open("", "_blank");
    newWindow?.document.write(`
      <html>
        <head>
          <title>Print Data Atur Harga Pulsa</title>
          <style>
          body {
            font-family: Arial, sans-serif;
          }
            table {
              width: 100%;
              border-collapse: collapse;
              font-family: Arial, sans-serif;
            }
            table, th, td {
              border: 1px solid black;
            }
            thead {
                background-color: #E6EEE9;
            }
            th, td {
              padding: 8px;
              text-align: left;
            }

            
          </style>
        </head>
        <body>
          <h2>Data Atur Harga Pulsa</h2>
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th >Nama Provider</th>
                <th>Deskripsi</th>
                <th>Nominal Pulsa</th>
                <th>Harga Modal (Rp)</th>
                <th>Harga Jual (Rp)</th>
                <th>Margin (Rp)</th>
              </tr>
            </thead>
            <tbody>
              ${printContent}
            </tbody>
          </table>
        </body>
      </html>
    `);
    newWindow?.document.close();
    newWindow?.print();
  };

  ////   EXPORT EXCEL  ////
  const exportToExcel = (data: any[]) => {
    // Map the data to include only required fields
    const filteredData = data.map((item, index) => ({
      No: index + 1,
      "Nama Provider": item.operatorName,
      Deskripsi: item.description,
      "Nominal Pulsa": item.value?.toLocaleString(),
      "Harga Modal (Rp)": item.hargaModel?.toLocaleString(),
      "Harga Jual (Rp)": item.hargaJual?.toLocaleString(),
      "Margin (Rp)": item.margin?.toLocaleString(),
    }));

    // Create Excel sheet
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Atur Harga Pulsa");
    XLSX.writeFile(workbook, "data_atur_harga_pulsa_BRNR.xlsx");
  };

  ////   EXPORT CSV  ////
  const exportToCSV = (data: any[]) => {
    const headers = ["No", "Nama Provider", "Deskripsi", "Nominal Pulsa", "Harga Modal (Rp)", "Harga Jual (Rp)", "Margin (Rp)"];
    const csvContent = [
      headers.join(","),
      ...data.map((item, index) => [index + 1, item.operatorName, item.description, item.value?.toLocaleString(), item.hargaModel?.toLocaleString(), item.hargaJual?.toLocaleString(), item.margin?.toLocaleString()].join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data_atur_harga_pulsa_BRNR.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative">
      <div
        className="text-sm text-white bg-primary2 rounded-xl px-7 py-4 flex items-center cursor-pointer"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)} // Toggle dropdown
      >
        Export
      </div>
      {isDropdownOpen && (
        <div className="absolute top-full right-0 bg-white text-black border rounded-lg shadow-lg mt-1">
          {["PDF", "Print", "Excel", "CSV"].map((format) => (
            <button key={format} className="block px-7 py-2 hover:bg-green-100 hover:w-full" onClick={() => handleExport(format)}>
              {format}
            </button>
          ))}
        </div>
      )}

      {/* Modal Input Jumlah Data */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-99999">
          <div className="bg-white p-6 rounded-xl   shadow-xl xl:ms-60">
            <h2 className="text-lg font-semibold mb-4 text-black-2">Masukkan jumlah data yang ingin di Export</h2>
            <div className="flex gap-2 items-center mb-6">
              <input type="number" min={1} max={total_data} value={exportLimit} onChange={(e) => setExportLimit(e.target.value)} className="w-[70%] border rounded-md px-4 py-2" placeholder={`Contoh: 50 (max ${total_data})`} />

              <button className="bg-gray-300 text-black px-2 py-2  rounded-lg hover:bg-gray-400 text-sm" onClick={() => setExportLimit(total_data.toString())}>
                Semua Data
              </button>
            </div>
            <div className="flex justify-end gap-3">
              <button className="bg-primary2 text-white px-4 py-2 rounded-lg hover:bg-gray-600" onClick={handleSubmitExport}>
                Export
              </button>

              <button className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600" onClick={() => setIsModalOpen(false)}>
                Batal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExportData;
