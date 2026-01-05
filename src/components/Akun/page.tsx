"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/app/context/dataadmin/store";

const PageKepengurusan = () => {
  const { dataAdmin } = useAdmin();
  const tabs = [
    { label: "Manajemen Admin", path: "/dashboard/akun/user-admin", id: 1 },
    { label: "Manajemen Role", path: "/dashboard/akun/role", id: 2 },
    { label: "Manajemen Halaman", path: "/dashboard/akun/roleback-user", id: 3 },
  ];
  const currentPath = usePathname();
  const [isClicked, setIsClicked] = useState(false);
  const handleTabClick = (id: number) => {
    setIsClicked(true);
  };

  // Validasi untuk tombol tambah
  const addButtonConfig = {
    "/dashboard/akun/user-admin": { text: "Tambah Pengguna", href: "/dashboard/akun/user-admin/tambah-admin" },
    "/dashboard/akun/role": { text: "Tambah Role", href: "/dashboard/akun/role/tambah-role" },
    "/dashboard/akun/roleback-user": { text: "Tambah Halaman", href: "/dashboard/akun/roleback-user/tambah-halaman" },
  } as const;

  const addButtonText = addButtonConfig[currentPath as keyof typeof addButtonConfig]?.text ?? "Tambah";
  const addButtonHref = addButtonConfig[currentPath as keyof typeof addButtonConfig]?.href ?? "#";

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

        {(dataAdmin?.role?.name === "Administrator" || ["Tambah Role", "Tambah Pengguna"].includes(addButtonText)) && (
          <Link href={addButtonHref}>
            <div className="border border-primary2 px-6 py-2 rounded-lg text-primary2 cursor-pointer">{addButtonText}</div>
          </Link>
        )}
      </div>
    </>
  );
};

export default PageKepengurusan;
