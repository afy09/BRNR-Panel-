"use client";

import React from "react";
import Link from "next/link";
import PageKepengurusan from "../page";
import { ArrowPengurusRight } from "../icons";
import Image from "next/image";

interface PageNasionalProps {
  dataNasional: any[];
  currentPage: string;
  totalPage: number;
  dataPeriodeYear: any[];
  dataListPeriodeNasional: any[];
}

const Nasional: React.FC<PageNasionalProps> = ({ dataPeriodeYear, dataListPeriodeNasional }) => {
  return (
    <>
      <div className="border rounded-t-2xl">
        {/* Header Kepengurusan */}
        <div className="p-4">
          <PageKepengurusan dataPeriodeYear={dataPeriodeYear} />
        </div>

        {/* List Periode Nasional */}
        <div className="w-full">
          {dataListPeriodeNasional.length > 0 ? (
            dataListPeriodeNasional.map((periode) => (
              <Link key={periode.id} href={`/dashboard/kepengurusan/nasional?periode_id=${periode.id}`} passHref>
                <div className="border rounded-xl mx-4 p-4 my-4 flex justify-between items-center cursor-pointer">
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

export default Nasional;
