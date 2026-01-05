import React from "react";
import TambahKoinVideo from "@/components/vidio/koinVideo/tambahKoinVideo";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Video - Tambah Koin",
};
export default async function page() {
  return (
    <>
      <TambahKoinVideo />
    </>
  );
}

export const dynamic = "force-dynamic";
