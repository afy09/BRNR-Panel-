"use client";

import React from "react";
import { useRouter } from "next/navigation";
import PageKepengurusan from "../page";
import { ArrowPengurusRight } from "../icons";
import Image from "next/image";
import Link from "next/link";

interface PageNasionalProps {
  dataNasional: any[];
  currentPage: string;
  totalPage: number;
  dataPeriodeYear: any[];
  dataListPeriodeProvinsi: any[];
}

const Provinsi: React.FC<PageNasionalProps> = ({ dataPeriodeYear, dataListPeriodeProvinsi }) => {
  const router = useRouter();
  return (
    <>
      <div className="border rounded-t-2xl">
        {/* Header Kepengurusan */}
        <div className="p-4">
          <PageKepengurusan dataPeriodeYear={dataPeriodeYear} />
        </div>

        {/* List Periode Nasional */}
        <div className="w-full">
          {dataListPeriodeProvinsi.length > 0 ? (
            dataListPeriodeProvinsi.map((periode) => (
              <Link key={periode.id} href={`/dashboard/kepengurusan/province?periode_id=${periode.id}`} passHref>
                <div key={periode.id} className="border rounded-xl mx-4 p-4 my-4 flex justify-between items-center cursor-pointer">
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
              </Link>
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

export default Provinsi;
