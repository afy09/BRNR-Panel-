import React, { useState } from "react";
import * as XLSX from "xlsx";

const ExportData = ({ data }: { data: any[] }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleExport = (format: string) => {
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
      default:
        break;
    }
    setIsDropdownOpen(false); // Close dropdown after selection
  };

  ////   EXPORT PDF  ////
  const exportToPDF = (data: any[]) => {
    const { jsPDF } = require("jspdf");
    require("jspdf-autotable");

    const doc = new jsPDF();
    const tableData = data.map((item) => [item.id_forum, item.judul_forum, item.kategori, item.tanggal_dibuat, item.status]);

    doc.text("Data Forum", 14, 10);
    doc.autoTable({
      head: [["ID", "Judul Forum", "Kategori", "Tanggal Dibuat", "Status"]],
      body: tableData,
    });

    doc.save("data_forum_BRNR.pdf");
  };

  ////   EXPORT PRINT  ////
  const exportToPrint = () => {
    const printContent = data
      .map(
        (item) =>
          `<tr>
            <td>${item.id_forum}</td>
            <td style="text-transform: capitalize;">${item.judul_forum}</td>
            <td>${item.kategori}</td>
            <td>${item.tanggal_dibuat}</td>
            <td style="text-transform: capitalize;">${item.status}</td>
          </tr>`
      )
      .join("");

    const newWindow = window.open("", "_blank");
    newWindow?.document.write(`
      <html>
        <head>
          <title>Print Data Forum</title>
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
          <h2>Data Forum</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th >Judul Forum</th>
                <th>Kategori</th>
                <th>Tanggal Dibuat</th>
                <th>Status</th>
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
    const filteredData = data.map((item) => ({
      ID: item.id_forum,
      "Judul Forum": item.judul_forum,
      Kategori: item.kategori,
      "Tanggal Dibuat": item.tanggal_dibuat,
      Status: item.status,
    }));

    // Create Excel sheet
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Forum");
    XLSX.writeFile(workbook, "data_forum_BRNR.xlsx");
  };

  ////   EXPORT CSV  ////
  const exportToCSV = (data: any[]) => {
    const headers = ["ID", "Judul Forum", "Kategori", "Tanggal Dibuat", "Status"];
    const csvContent = [headers.join(","), ...data.map((item) => [item.id_forum, item.judul_forum, item.kategori, item.tanggal_dibuat, item.status].join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data_forum_BRNR.csv";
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
      {isDropdownOpen && ( // Show dropdown if open
        <div className="absolute top-full right-0 bg-white text-black border rounded-lg shadow-lg mt-1">
          <button className="block px-7 py-2 hover:bg-green-100 hover:w-full rounded-t-lg" onClick={() => handleExport("PDF")}>
            PDF
          </button>
          <button className="block px-7 py-2 hover:bg-green-100 hover:w-full " onClick={() => handleExport("Print")}>
            Print
          </button>
          <button className="block px-7 py-2 hover:bg-green-100 hover:w-full " onClick={() => handleExport("Excel")}>
            Excel
          </button>
          <button className="block px-7 py-2 hover:bg-green-100 hover:w-full rounded-b-lg" onClick={() => handleExport("CSV")}>
            CSV
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportData;
