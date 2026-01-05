"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import SidebarDropdown from "@/components/Sidebar/SidebarDropdown";
import { usePathname, useRouter } from "next/navigation";

const SidebarItem = ({ item, pageName, setPageName, getIcon }: any) => {
  const pathname = usePathname();
  const router = useRouter();
  const [loading, setLoading] = useState(false); // Tambahkan state loading

  const handleClick = () => {
    setLoading(true);
    const updatedPageName = pageName !== item.label.toLowerCase() ? item.label.toLowerCase() : "";
    setPageName(updatedPageName);
    router.push(item.route); // Memicu navigasi
  };
  useEffect(() => {
    setLoading(false);
  }, [pathname]);

  // Cek apakah item aktif
  const isActive = (item: any) => {
    if (item.route === pathname) return true;
    if (pathname.includes("pengguna") && item.route && item.route.includes("pengguna")) {
      return true;
    }
    if (pathname.includes("forum") && item.route && item.route.includes("forum")) {
      return true;
    }

    if (pathname.includes("event") && item.route && item.route.includes("event")) {
      return true;
    }
    if (pathname.includes("arisan") && item.route && item.route.includes("arisan")) {
      return true;
    }

    if (pathname.includes("kepengurusan") && item.route && item.route.includes("kepengurusan")) {
      return true;
    }
    if (pathname.includes("ppob") && item.route && item.route.includes("ppob")) {
      return true;
    }
    if (pathname.includes("ppob/atur-harga") && item.route && item.route.includes("ppob/atur-harga")) {
      return true;
    }
    if (pathname.includes("unggah-gambar") && item.route && item.route.includes("unggah-gambar")) {
      return true;
    }

    if (pathname.includes("merchandise") && item.route && item.route.includes("merchandise")) {
      return true;
    }
    if (pathname.includes("chat") && item.route && item.route.includes("chat")) {
      return true;
    }
    if (pathname.includes("video/manage-video") && item.route && item.route.includes("video/manage-video")) {
      return true;
    }
    if (pathname.includes("video/koin") && item.route && item.route.includes("video/koin")) {
      return true;
    }
    if (pathname.includes("video/livestream") && item.route && item.route.includes("video/livestream")) {
      return true;
    }
    if (pathname.includes("akun") && item.route && item.route.includes("akun")) {
      return true;
    }
    if (pathname.includes("rincian") && item.route && item.route.includes("rincian")) {
      return true;
    }
    if (item.children) {
      return item.children.some((child: any) => isActive(child));
    }
    return false;
  };

  const isItemActive = isActive(item);

  // Disable jika user belum terverifikasi dan item membutuhkan verifikasi

  return (
    <>
      <Link
        href={item.route}
        onClick={handleClick}
        className={`${isItemActive ? "bg-[#E6EEE91F] text-primary fill-primary dark:bg-meta-4 text-[12px]" : ""} 
         group relative flex items-center gap-2.5 rounded-lg px-4 py-3 text-[14px]  
         text-bodydark1 duration-300 ease-in-out hover:bg-[#E6EEE91F] dark:hover:bg-meta-4"}`}>
        {getIcon(item.label)}
        <span className={loading ? "" : ""}>{item.label}</span>
        {item.children && (
          <svg className={`absolute right-4 top-1/2 -translate-y-1/2 fill-current ${pageName === item.label.toLowerCase() && "rotate-180"}`} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.41107 6.9107C4.73651 6.58527 5.26414 6.58527 5.58958 6.9107L10.0003 11.3214L14.4111 6.91071C14.7365 6.58527 15.2641 6.58527 15.5896 6.91071C15.915 7.23614 15.915 7.76378 15.5896 8.08922L10.5896 13.0892C10.2641 13.4147 9.73651 13.4147 9.41107 13.0892L4.41107 8.08922C4.08563 7.76378 4.08563 7.23614 4.41107 6.9107Z"
              fill=""
            />
          </svg>
        )}
      </Link>

      {item.children && (
        <div className={`translate transform overflow-hidden ${pageName !== item.label.toLowerCase() && "hidden"}`}>
          <SidebarDropdown item={item.children} />
        </div>
      )}
    </>
  );
};

export default SidebarItem;
