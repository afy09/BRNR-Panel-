"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const PageKepengurusan = () => {
  const tabs = [
    { label: "Pulsa", path: "/dashboard/ppob/atur-harga/pulsa", id: 1 },
    { label: "Paket Data", path: "/dashboard/ppob/atur-harga/paket-data", id: 2 },
    { label: "Produk PPOB", path: "/dashboard/ppob/atur-harga/produk-ppob", id: 3 },
  ];
  const currentPath = usePathname();
  const [isClicked, setIsClicked] = useState(false);
  const handleTabClick = (id: number) => {
    setIsClicked(true);
  };

  return (
    <>
      <div className="flex justify-between px-4 py-4 ">
        {/* Tabs Navigation */}
        <div className="flex items-center gap-4">
          {tabs.map((tab) => (
            <Link
              key={tab.label}
              href={tab.path}
              onClick={() => handleTabClick(tab.id)}
              className={`px-4 py-2 rounded-lg capitalize transition-all ${currentPath === tab.path ? "bg-primary2 text-white" : "bg-[#E8E8E8] text-[#828282]"} ${isClicked ? "animate-pulse" : ""}`}>
              {tab.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default PageKepengurusan;
