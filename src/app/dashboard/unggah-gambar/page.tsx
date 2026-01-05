import React from "react";
import { Metadata } from "next";
import Unggah from "@/components/UnggahGambar/index";
import { fetchDataImage } from "@/app/api/uploadimage/get/getImage";

export const metadata: Metadata = {
  title: "Panel BRNR | Unggah Gambar",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string } }) {
  const dataMedia = await fetchDataImage({});
  return (
    <>
      <Unggah dataMedia={dataMedia} />
    </>
  );
}

export const dynamic = "force-dynamic";
