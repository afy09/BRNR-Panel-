import React from "react";
import NoDataImage from "./noDataImage";

const NoDataForum = () => {
  return (
    <>
      <div>
        <table className="w-full">
          <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px] rounded-lg">
            <tr>
              <th className="font-normal p-3">No</th>
              <th className="font-normal p-3">Judul Forum</th>
              <th className="font-normal p-3">Kategori</th>
              <th className="font-normal p-3">Tanggal di buat</th>
              <th className="font-normal p-3">Status</th>
              <th className="font-normal p-3">Aksi</th>
            </tr>
          </thead>
        </table>
      </div>
      <NoDataImage />
    </>
  );
};

export default NoDataForum;
