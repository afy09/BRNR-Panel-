import React from "react";
import NoDataImage from "./noDataImage";

const NoData = () => {
  return (
    <div className="w-full">
      <table className="table-auto mt-10 w-full">
        <thead className="bg-[#E6EEE9] text-[#252525] font-light text-[14px]">
          <tr>
            <th className="font-normal  p-3">No </th>
            <th className="font-normal  p-3">Nama </th>
            <th className="font-normal  p-3">No Telepon </th>
            <th className="font-normal  p-3">Email</th>
            <th className="font-normal  p-3">Status</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
      <NoDataImage />
    </div>
  );
};

export default NoData;
