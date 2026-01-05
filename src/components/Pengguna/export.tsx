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
    const tableData = data.map((item) => [item.id, item.name, item.phone, item.email, item.position?.position_name, item.status_anggota?.status]);

    doc.text("Data Pengguna", 14, 10);
    doc.autoTable({
      head: [["ID", "Nama", "Nomor Telepon", "Email", "Jabatan", "Status"]],
      body: tableData,
    });

    doc.save("data_pengguna.pdf");
  };

  ////   EXPORT PRINT  ////
  const exportToPrint = () => {
    const printContent = data
      .map(
        (item) =>
          `<tr>
            <td>${item.id}</td>
            <td style="text-transform: capitalize;">${item.name}</td>
            <td>${item.phone}</td>
            <td>${item.email}</td>
            <td>${item.position?.position_name}</td>
            <td>${item.status_anggota?.status}</td>
          </tr>`
      )
      .join("");

    const newWindow = window.open("", "_blank");
    newWindow?.document.write(`
      <html>
        <head>
          <title>Print Data Anggota</title>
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
          <h2>Data Pengguna</h2>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th >Nama</th>
                <th>Nomor Telepon</th>
                <th>Email</th>
                <th>Jabatan</th>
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
      ID: item.id,
      Nama: item.name,
      "Nomor Telepon": item.phone,
      Email: item.email,
      Jabatan: item.position?.position_name,
      Status: item.status_anggota?.status,
    }));

    // Create Excel sheet
    const worksheet = XLSX.utils.json_to_sheet(filteredData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Data Anggota");
    XLSX.writeFile(workbook, "data_anggota.xlsx");
  };

  ////   EXPORT CSV  ////
  const exportToCSV = (data: any[]) => {
    const headers = ["ID", "Nama", "Nomor Telepon", "Email", "Jabatan", "Status"];
    const csvContent = [headers.join(","), ...data.map((item) => [item.id, item.name, item.phone, item.email, item.position?.position_name, item.status_anggota?.status].join(","))].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "data_anggota.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative">
      <div
        className="text-sm text-white bg-primary2 rounded-xl px-7 py-3 flex items-center cursor-pointer"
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
