"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import SidebarItem from "@/components/Sidebar/SidebarItem";
import ClickOutside from "@/components/ClickOutside";
import useLocalStorage from "@/hooks/useLocalStorage";
import { Ppob, Akun, Keluar, ArrowRight } from "./icon/icon";
import { Home09Icon, UserGroupIcon, DashboardSquare02Icon, Video02Icon, Calendar02Icon, Comment01Icon, Wallet02Icon, WorkflowSquare06Icon, ImageUploadIcon, ProductLoadingIcon, Money03Icon, LicenseMaintenanceIcon } from "hugeicons-react";
import { deleteCookie } from "cookies-next";
import { useRouter, usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { DataSidebar } from "@/models/Sidebar";
import { useAdmin } from "@/app/context/dataadmin/store";
import { removeToken } from "@/libs/axiosInstance";
import { DataHakAkses } from "@/models/DataHakAkses";

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
  dataSidebar: DataSidebar[];
  dataHakAkses: DataHakAkses[];
}

const getIcon = (label: any) => {
  switch (label) {
    case "Beranda":
      return <Home09Icon />;
    case "PPOB":
      return <Ppob />;
    case "Management Chat":
      return <Comment01Icon />;
    case "Management Forum":
      return <DashboardSquare02Icon />;
    case "Management Pengguna":
      return <UserGroupIcon />;
    case "Management Video":
      return <Video02Icon />;
    case "Management Event":
      return <Calendar02Icon />;
    case "Kepengurusan":
      return <WorkflowSquare06Icon />;
    case "Akun":
      return <Akun />;
    case "Umroh Gotong Royong":
      return <Wallet02Icon />;
    case "Rincian Pembagian BRNR":
      return <Money03Icon />;
    case "Unggah Gambar":
      return <ImageUploadIcon />;
    case "Merchandise":
      return <ProductLoadingIcon />;
    case "Maintenance":
      return <LicenseMaintenanceIcon />;
    case "Keluar":
      return <Keluar />;
    default:
      return null;
  }
};

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen, dataSidebar, dataHakAkses }) => {
  const router = useRouter();
  const pathname = usePathname();
  const { dataAdmin } = useAdmin();
  const [pageName, setPageName] = useLocalStorage("selectedMenu", "dashboard");
  const [checkingAccess, setCheckingAccess] = useState(true);
  const handleLogout = () => {
    removeToken();
    deleteCookie("token", { path: "/" });
    router.push("/");
    window.location.reload(); // Refresh halaman
  };

  // VALIDASI HALAMAN

  useEffect(() => {
    if (!dataHakAkses || dataHakAkses.length === 0) {
      setCheckingAccess(false);
      return;
    }

    // Step 1: Ambil semua menuItems termasuk children jika parent route kosong
    const allMenuItems = dataHakAkses.flatMap((akses) =>
      akses.menuItems.flatMap((item) => {
        // Jika item route kosong dan punya children, ambil data dari children
        if (item.route === "" && Array.isArray(item.children) && item.children.length > 0) {
          return item.children.map((child: any) => ({
            route: child.route,
            MenuAccess: item.MenuAccess, // Ambil dari parent
          }));
        }

        // Kalau route-nya langsung ada, ambil langsung
        return {
          route: item.route,
          MenuAccess: item.MenuAccess,
        };
      })
    );

    // Step 2: Potong pathname ke 3 segmen pertama → '/dashboard/ppob'
    const pathWithoutQuery = pathname?.split("?")[0] ?? "";
    const segments = pathWithoutQuery.split("/").slice(0, 3);
    const trimmedPath = segments.join("/");

    // Step 3: Cari yang route-nya cocok dengan trimmedPath
    const matchedItem = allMenuItems.find((item) => item.route?.startsWith(trimmedPath));

    // Step 4: Validasi berdasarkan isActive
    if (matchedItem?.MenuAccess?.isActive === false && pathname !== "/dashboard") {
      router.push("/dashboard");
    } else {
      setCheckingAccess(false); // akses aman, boleh render
    }
  }, [pathname, dataHakAkses]);

  if (checkingAccess) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white bg-opacity-75 z-999999">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <ClickOutside onClick={() => setSidebarOpen(false)}>
      <aside className={`fixed left-0 top-0 z-10 flex h-screen w-67 flex-col overflow-y-hidden bg-primary3 duration-300 ease-linear dark:bg-boxdark lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        {/* SIDEBAR HEADER */}
        <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-0 lg:mt-10">
          <Link className="text-[#FFFFFF] text-[27px] w-full font-bold" href="/">
            Dashboard BRNR
          </Link>

          <button onClick={() => setSidebarOpen(!sidebarOpen)} aria-controls="sidebar" className="block lg:hidden">
            <ArrowRight />
          </button>
        </div>

        <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
          {/* Sidebar Menu */}
          <nav className="mt-5 px-4 py-4 lg:mt-9 lg:px-6">
            {dataSidebar.map((group, groupIndex) => {
              const hasActiveMenu = group.menuItems.some((menuItem) => menuItem.MenuAccess?.some((access) => access.isActive && access.roleId === dataAdmin.role_id));

              return (
                <div key={groupIndex}>
                  <h3 className="mb-4 ml-4 text-[15px] text-gray-400">{group.name}</h3>
                  <ul className={`mb-4 flex flex-col ${hasActiveMenu ? "gap-2" : "gap-3"}`}>
                    {group.menuItems.map((menuItem, menuIndex) => {
                      const isAccessVisible = menuItem.MenuAccess?.some((access) => access.isActive && access.roleId === dataAdmin.role_id);

                      return (
                        isAccessVisible && (
                          <li key={menuIndex}>
                            {menuItem.action === "logout" ? (
                              <button onClick={handleLogout} className="flex items-center text-bodydark1 px-3 py-1 gap-2 text-left w-full">
                                {getIcon(menuItem.label)}
                                <span>{menuItem.label}</span>
                              </button>
                            ) : (
                              <SidebarItem item={menuItem} pageName={pageName} setPageName={setPageName} getIcon={getIcon} className="px-3 py-1" />
                            )}
                          </li>
                        )
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>
    </ClickOutside>
  );
};

export default Sidebar;
