import DetailAnggotaAktif from "@/components/Pengguna/Detail Anggota/detail";
import { Metadata } from "next";
import { fetchDetailPengguna } from "../../../../api/datapengguna/detailpengguna/get/getDetailPengguna";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Pengguna",
};

export default async function DetailAnggota({ params }: { params: { id: number } }) {
  const detailPengguna = await fetchDetailPengguna(params.id);
  return (
    <>
      <DetailAnggotaAktif detailPengguna={detailPengguna} />
    </>
  );
}

export const dynamic = "force-dynamic";
