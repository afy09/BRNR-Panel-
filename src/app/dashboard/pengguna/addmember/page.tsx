import TambahAnggota from "@/components/Pengguna/Tambah Anggota/page";
import { Metadata } from "next";
import { fetchActivateAnggota } from "../../../api/dataactivateanggota/get/getActivate";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Pengguna",
};

export default async function TambahAnggotaPage() {
  const dataAnggotaActivate = await fetchActivateAnggota();
  return (
    <>
      <TambahAnggota dataAnggotaActivate={dataAnggotaActivate} />
    </>
  );
}

export const dynamic = "force-dynamic";
