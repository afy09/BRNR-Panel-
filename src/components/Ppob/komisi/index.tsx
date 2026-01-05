"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const PageKepengurusan = () => {
  const tabs = [
    { label: "DPP", path: "/dashboard/ppob/komisi", id: 1 },
    { label: "DPW", path: "/dashboard/ppob/komisi/dpw", id: 2 },
    { label: "DPC", path: "/dashboard/ppob/komisi/dpc", id: 3 },
    { label: "PAC", path: "/dashboard/ppob/komisi/pac", id: 4 },
    { label: "PAR", path: "/dashboard/ppob/komisi/par", id: 5 },
  ];
  const currentPath = usePathname();

  return (
    <>
      <div className="flex justify-between px-4 py-4 ">
        {/* Tabs Navigation */}
        <div className="flex items-center gap-4">
          {tabs.map((tab) => (
            <Link key={tab.label} href={tab.path} className={`px-4 py-2 rounded-lg capitalize transition-all ${currentPath === tab.path ? "bg-primary2 text-white" : "bg-[#E8E8E8] text-[#828282]"} `}>
              {tab.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default PageKepengurusan;
