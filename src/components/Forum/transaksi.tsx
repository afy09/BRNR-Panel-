import React from "react";
import { Export } from "./icon/icon";

interface Transaction {
  idOrder: string;
  jenisTransaksi: string;
  metodeTransaksi: string;
  nominal: number;
  status: string;
}

interface TableProps {
  transactions: Transaction[];
}

const ResponsiveTable: React.FC<TableProps> = ({ transactions }) => {
  return (
    <div className="overflow-x-auto">
      <div className="flex justify-between">
        <div className="flex gap-3 items-center">
          <input type="date" />
          <div className="">
            <button className="bg-primary text-white py-2 px-7 rounded-full flex gap-3 items-center">
              <Export />
              Export
            </button>
          </div>
        </div>
      </div>
      <table className="min-w-full bg-white border border-gray-200">
        <thead>
          <tr>
            <th className="px-4 py-2 border-b">ID Order</th>
            <th className="px-4 py-2 border-b">Jenis Transaksi</th>
            <th className="px-4 py-2 border-b">Metode Transaksi</th>
            <th className="px-4 py-2 border-b">Nominal</th>
            <th className="px-4 py-2 border-b">Status</th>
            <th className="px-4 py-2 border-b">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.idOrder} className="text-center">
              <td className="px-4 py-2 border-b">{transaction.idOrder}</td>
              <td className="px-4 py-2 border-b">{transaction.jenisTransaksi}</td>
              <td className="px-4 py-2 border-b">{transaction.metodeTransaksi}</td>
              <td className="px-4 py-2 border-b">Rp {transaction.nominal.toLocaleString("id-ID")}</td>
              <td className={`px-4 py-2 border-b ${transaction.status === "Sukses" ? "text-green-500" : transaction.status === "Gagal" ? "text-red-500" : "text-yellow-500"}`}>{transaction.status}</td>
              <td className="px-4 py-2 border-b">
                <button className="text-primary">Lihat Detail</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ResponsiveTable;
