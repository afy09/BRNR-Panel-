import React from "react";
import Image from "next/image";
import Link from "next/link";

const TablePesertaArisan = () => {
  return (
    <>
      <div className="flex justify-between mt-10 mb-3">
        <div className=" ">
          <input type="search" className="p-3 w-[400px] outline-none border rounded-2xl placeholder:text-[#9B9B9B]" placeholder="Cari Informasi" />
        </div>

        <div className="flex gap-3">
          <div className="text-sm bg-white border border-primary2 text-primary2 rounded-xl px-6 flex items-center">
            <button className="">Mulai Pengundian Sekarang</button>
          </div>

          <div className="text-sm text-white bg-primary2 rounded-xl px-6 flex items-center">
            <button className="">Eksport</button>
          </div>
        </div>
      </div>

      <div className="w-full">
        <table className="table-auto w-full">
          <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
            <tr>
              <th className="font-normal  p-3">ID</th>
              <th className="font-normal  p-3">Nama Pengguna</th>
              <th className="font-normal  p-3">No Telepon </th>
              <th className="font-normal  p-3">Email</th>
              <th className="font-normal  p-3">Tanggal Pendaftaran</th>
              <th className="font-normal  p-3">Jabatan</th>
              <th className="font-normal  p-3">Status</th>
              <th className="font-normal  p-3">Aksi</th>
            </tr>
          </thead>
          <tbody></tbody>
        </table>
        <div className="flex flex-col">
          <div className="flex justify-center  mt-12">
            <Image width={250} height={250} src={"/images/logo/datacenterkosong.png"} alt="kosong" className="flex justify-center content-center" />
          </div>
          <div>
            <p className="text=[#404040] text-[20px] font-medium text-center">Belum Ada Ringkasan Data Terbaru</p>
            <p className="text=[#9B9B9B] text-[14px] text-center">Data terbaru belum tersedia saat ini</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default TablePesertaArisan;
