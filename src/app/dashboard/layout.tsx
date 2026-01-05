import "jsvectormap/dist/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import { Poppins } from "next/font/google";
import "@/css/style.css";
import React from "react";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import { fetchAdmin } from "@/app/api/dataadmin/getAdmin";
import { fetchHakAkses } from "../api/Sidebar/getDataHakAkses";
import { DataAdminProvider } from "@/app/context/dataadmin/store";
import { fetchDataSidebar } from "../api/Sidebar/getDataSidebar";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import Eror from "@/components/ErorBundring/eror";
import { DataSidebar } from "@/models/Sidebar";
import { DataAdmin } from "@/models/DataAdmin";
import { DataHakAkses } from "@/models/DataHakAkses";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let dataAdmin: DataAdmin = {} as DataAdmin;
  let errorAdmin: string | null = null;

  try {
    dataAdmin = await fetchAdmin();
  } catch (error: any) {
    console.error("Error in RootLayout:", error.message);
    errorAdmin = error.message; // Kirim error ke DefaultLayout
  }

  let dataHakAkses: DataHakAkses[] = [];
  try {
    dataHakAkses = await fetchHakAkses();
  } catch (error: any) {
    console.error("Error in RootLayout:", error.message);
    errorAdmin = error.message;
  }

  let dataSidebar: DataSidebar[] = [];
  let errorSidebar: string | null = null;

  try {
    dataSidebar = await fetchDataSidebar();
  } catch (error: any) {
    console.error("Error in RootLayout:", error.message);
    errorSidebar = error.message; // Kirim error ke DefaultLayout
  }

  return (
    <DataAdminProvider dataAdmin={dataAdmin}>
      <DefaultLayout dataSidebar={dataSidebar} dataHakAkses={dataHakAkses} errorSidebar={errorSidebar} dataAdmin={dataAdmin} errorAdmin={errorAdmin}>
        <div className={`${poppins.className} dark:bg-boxdark-2 dark:text-bodydark`}>
          <ErrorBoundary errorComponent={Eror}>{children}</ErrorBoundary>
        </div>
      </DefaultLayout>
    </DataAdminProvider>
  );
}

export const dynamic = "force-dynamic";
