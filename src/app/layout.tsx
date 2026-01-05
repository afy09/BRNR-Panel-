"use client";
import "jsvectormap/dist/jsvectormap.css";
import "flatpickr/dist/flatpickr.min.css";
import { Roboto } from "next/font/google";
import "@/css/style.css";
import "nprogress/nprogress.css";
import React, { useEffect } from "react";
import NProgress from "nprogress";
import { usePathname } from "next/navigation";
import { ErrorBoundary } from "next/dist/client/components/error-boundary";
import Eror from "@/components/ErorBundring/eror";

const roboto = Roboto({
  weight: ["100", "300", "400", "500"],
  subsets: ["latin"],
});

// Fungsi peringatan di console
const consoleWarning = () => {
  console.log("%cPeringatan!", "color: red; font-size: 50px; font-weight: bold;");
  console.log(
    "%cIni adalah fitur browser yang ditujukan untuk developer. Jika seseorang meminta Anda untuk menyalin-menempel sesuatu di sini untuk mengaktifkan fitur akun atau meretas akun seseorang, ini adalah penipuan dan dapat memberikan mereka akses ke akun Anda.",
    "color: gray; font-size: 20px;"
  );
};
const NProgressLoader = () => {
  const pathname = usePathname();

  useEffect(() => {
    NProgress.configure({ showSpinner: false });
    const style = document.createElement("style");
    style.innerHTML = `
    #nprogress .bar {
      background-color: #22c55e; 
      height: 2px;
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 99999;
    }
    
     `;
    document.head.appendChild(style);

    const handleStart = () => NProgress.start();
    const handleStop = () => NProgress.done();

    document.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      const link = target.closest("a");
      if (link && link.href !== window.location.href) {
        handleStart();
      }
    });

    handleStop();

    return () => {
      handleStop();
    };
  }, [pathname]);

  return null;
};

// Root Layout
export default function RootLayout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    consoleWarning();
  }, []);

  return (
    <html lang="en">
      <body suppressHydrationWarning={true}>
        <NProgressLoader />
        <div className={`${roboto.className} dark:bg-boxdark-2 dark:text-bodydark`}>
          {/* <ErrorBoundary errorComponent={Eror}>{children}</ErrorBoundary> */}
          {children}
        </div>
      </body>
    </html>
  );
}
