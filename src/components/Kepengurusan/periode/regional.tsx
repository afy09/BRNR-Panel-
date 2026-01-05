"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PageKepengurusan from "../page";
import { ArrowPengurusRight } from "../icons";
import Image from "next/image";

interface PageNasionalProps {
  dataNasional: any[];
  currentPage: string;
  totalPage: number;
  dataPeriodeYear: any[];
  dataListPeriodeRegional: any[];
}

const Regional: React.FC<PageNasionalProps> = ({ dataPeriodeYear, dataListPeriodeRegional }) => {
  const router = useRouter();

  const handleNavigate = (id: string) => {
    // Navigasi ke halaman dengan query params
    router.push(`/dashboard/kepengurusan/regional?periode_id=${id}`);
  };

  return (
    <>
      <div className="border rounded-t-2xl">
        {/* Header Kepengurusan */}
        <div className="p-4">
          <PageKepengurusan dataPeriodeYear={dataPeriodeYear} />
        </div>

        {/* List Periode Nasional */}
        <div className="w-full">
          {dataListPeriodeRegional.length > 0 ? (
            dataListPeriodeRegional.map((periode) => (
              <div key={periode.id} className="border rounded-xl mx-4 p-4 my-4 flex justify-between items-center cursor-pointer" onClick={() => handleNavigate(periode.id)}>
                <div>
                  Periode{" "}
                  {new Date(periode.start_date).toLocaleDateString("id-ID", {
                    year: "numeric",
                  })}{" "}
                  -{" "}
                  {new Date(periode.end_date).toLocaleDateString("id-ID", {
                    year: "numeric",
                  })}
                </div>
                <ArrowPengurusRight />
              </div>
            ))
          ) : (
            <div className="flex justify-center items-center py-10">
              <Image width={250} height={250} src={"/images/logo/datacenterkosong.png"} alt="kosong" className="flex justify-center content-center" />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Regional;
