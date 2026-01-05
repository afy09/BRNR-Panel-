"use client";
import React from "react";
import NoDataImage from "./noDataImage";

const NoDataPengurus = () => {
  return (
    <div className="w-full mt-5">
      <table className="table-auto w-full">
        <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
          <tr>
            <th className="font-normal  p-3">No</th>
            <th className="font-normal  p-3">No Anggota</th>
            <th className="font-normal  p-3">Nama Lengkap</th>
            <th className="font-normal  p-3">Jabatan</th>
            <th className="font-normal  p-3">Kontak</th>
            <th className="font-normal  p-3">Tanggung Jawab</th>
            <th className="font-normal  p-3">Aksi</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
      <NoDataImage />
    </div>
  );
};

export default NoDataPengurus;
