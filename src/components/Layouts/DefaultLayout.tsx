"use client";
import React, { useState, ReactNode, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import { DataSidebar } from "@/models/Sidebar";
import { DataAdmin } from "@/models/DataAdmin";
import { DataHakAkses } from "@/models/DataHakAkses";
import { removeToken } from "@/libs/axiosInstance";

interface DefaultLayoutProps {
  children: React.ReactNode;
  dataSidebar: DataSidebar[];
  dataHakAkses: DataHakAkses[];
  errorSidebar: string | null;
  dataAdmin: DataAdmin;
  errorAdmin: string | null;
}

export default function DefaultLayout({ children, dataSidebar, errorSidebar, dataAdmin, errorAdmin, dataHakAkses }: DefaultLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (errorSidebar === "unauthorized") {
      console.warn("Unauthorized error detected, removing token...");
      removeToken(); // Hapus token jika ada error 401
    }
  }, [errorSidebar]);

  return (
    <>
      {/* <!-- ===== Page Wrapper Start ===== --> */}
      <div className="flex">
        {/* <!-- ===== Sidebar Start ===== --> */}
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} dataSidebar={dataSidebar} dataHakAkses={dataHakAkses} />
        {/* <!-- ===== Sidebar End ===== --> */}

        {/* <!-- ===== Content Area Start ===== --> */}
        <div className="relative flex flex-1 flex-col lg:ml-67">
          {/* <!-- ===== Header Start ===== --> */}
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} dataAdmin={dataAdmin} errorAdmin={errorAdmin} />
          {/* <!-- ===== Header End ===== --> */}

          {/* <!-- ===== Main Content Start ===== --> */}
          <main>
            <div className="mx-auto max-w-screen-2xl p-4 md:p-4 2xl:p-4">{children}</div>
          </main>
          {/* <!-- ===== Main Content End ===== --> */}
        </div>
        {/* <!-- ===== Content Area End ===== --> */}
      </div>
      {/* <!-- ===== Page Wrapper End ===== --> */}
    </>
  );
}
