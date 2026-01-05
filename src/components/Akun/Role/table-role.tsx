"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { IconAkun } from "../icon";
import { Search } from "@/components/Pengguna/icon/icon";

const TableListRole = ({ dataListRole }: { dataListRole: any[] }) => {
  const [search, setsearch] = useState("");
  const router = useRouter();

  return (
    <div className=" rounded-2xl p-4">
      <div className="mt-5 flex flex-col gap-2">
        {dataListRole.map((items: any) => {
          return (
            <div className="border rounded-xl py-4 px-3 flex justify-between items-center mt-3 hover:shadow-lg transition-shadow cursor-pointer">
              <div className="flex gap-3">
                <div>
                  <IconAkun />
                </div>
                <div className="flex gap-10 items-center">
                  <div className="flex flex-col text-start">
                    <div className="text-primary2 text-[16px] font-semibold">{items?.name}</div>
                    <div className="text-[12px]">{items?.role?.name}</div>
                  </div>
                  {/* <div>
                    <div className={`px-2 py-1 rounded-lg text-sm ${items?.status ? "bg-green-100 text-primary4" : "bg-red-100 text-red-600"}`}>{items?.status ? "Aktif" : "Tidak Aktif"}</div>
                  </div> */}
                </div>
              </div>
              <Link href={`/dashboard/akun/role/detail/${items?.id}`}>
                <div className="text-black-2 font-medium">Lihat Detail</div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TableListRole;
