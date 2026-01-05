"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import NoDataPengurus from "../no-data/noDataPengurus";
import { ArrowBack } from "../Pengguna/icon/icon";

const Provinsi = ({ dataProvinsi, currentPage, totalPage, searchParams }: { dataProvinsi: any[]; currentPage: string; totalPage: number; searchParams: { periode_id?: string; province_id?: string } }) => {
  const router = useRouter();

  // Mengambil query params periode_id dari URL
  const periode_id = searchParams.periode_id;
  const province_id = searchParams.province_id;

  const handlePageChange = (newPage: string) => {
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("page", newPage.toString());
    router.push(`?${urlParams.toString()}`);
  };

  return (
    <>
      <div className="border rounded-t-2xl ">
        <div className="flex justify-between px-6 py-6">
          <Link href={`/dashboard/kepengurusan/province${periode_id ? `?periode_id=${periode_id}` : ""}`}>
            <div className="flex gap-3 items-center">
              <ArrowBack />
              <div className="flex gap-2">
                <p className="text-[20px] font-semibold text-black-2">DPW</p>
                {dataProvinsi.map(
                  (member, index) =>
                    index === 0 && (
                      <p key={index} className="text-[20px] font-semibold text-black-2">
                        {member?.kepengurusan?.tingkat_kepengurusan?.location?.name}
                      </p>
                    )
                )}
              </div>
            </div>
          </Link>

          {/* Link "Tambah Kepengurusan" yang membawa periode_id */}
          {/* <Link href={`/dashboard/kepengurusan/tambah-nasional?periode_id=${periode_id}`}>
            <div className="border border-primary2  px-4 py-2 text-primary2 rounded-lg">
              <button>Tambah Kepengurusan</button>
            </div>
          </Link> */}
        </div>
        <div className="w-full">
          {dataProvinsi && dataProvinsi.length > 0 ? (
            <table className="w-full">
              <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
                <tr>
                  <th className="font-normal p-3">No</th>
                  <th className="font-normal p-3">No Anggota</th>
                  <th className="font-normal p-3">Nama Lengkap</th>
                  <th className="font-normal p-3">Jabatan</th>
                  <th className="font-normal p-3">Kontak</th>
                  <th className="font-normal p-3">Tanggung Jawab</th>
                  <th className="font-normal p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {dataProvinsi.map((member, index) => (
                  <tr key={member.id} className="text-center text-black-2 text-[13px] border">
                    <td className="p-3 uppercase">{index + 1}</td>
                    <td className="p-3 uppercase">{member.user?.membership_card?.membership_number || "-"}</td>
                    <td className="p-3 uppercase">{member.user?.name}</td>
                    <td className="p-3 capitalize">{member.position?.position_name}</td>
                    <td className="p-3">{member.user?.phone}</td>
                    <td className="p-3">{member.specific_position?.specific_name}</td>
                    <td className="p-3 flex gap-2 justify-center">
                      <Link href={`/dashboard/kepengurusan/detailProvinsi/${member.id}?periode_id=${periode_id}${province_id ? `&province_id=${province_id}` : ""}`}>
                        <span className="text-primary2">Detail</span>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <NoDataPengurus />
          )}
        </div>
      </div>

      {/* Pagination */}
      {dataProvinsi && dataProvinsi.length > 0 && (
        <div className="flex justify-end items-center mt-6 text-[12px]">
          <button
            onClick={() => handlePageChange((parseInt(currentPage) - 1).toString())}
            disabled={parseInt(currentPage) <= 1}
            className={`px-4 py-2 mx-1 rounded ${parseInt(currentPage) <= 1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Prev
          </button>

          <span className="px-4 py-2 mx-1 text-primary2 border border-primary2 rounded">{`Page ${currentPage} of ${totalPage}`}</span>

          <button
            onClick={() => handlePageChange((parseInt(currentPage) + 1).toString())}
            disabled={parseInt(currentPage) >= totalPage}
            className={`px-4 py-2 mx-1 rounded ${parseInt(currentPage) >= totalPage ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-primary2 text-white cursor-pointer"}`}>
            Next
          </button>
        </div>
      )}
    </>
  );
};

export default Provinsi;
