import Managementpengguna from "@/components/Pengguna/table-pg";
import AddAnggota from "@/components/Pengguna/page";
import { Metadata } from "next";
import { fetchAnggota } from "../../api/datapengguna/get/getPengguna";
import StatsPengguna from "@/components/Pengguna/pengguna";
import StatsPenggunaBaru from "@/components/Pengguna/penggunaBaru";
import { fetchStatsPengguna } from "../../api/datapengguna/dataStatsPengguna/get/getStatsPengguna";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Pengguna",
};

export default async function ManagementpenggunaPage({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";

  const dataAnggota = await fetchAnggota({ page, limit, search });
  const dataTotalPenguna = await fetchStatsPengguna();

  return (
    <>
      <StatsPengguna dataTotalPenguna={dataTotalPenguna} />
      <StatsPenggunaBaru dataTotalPenguna={dataTotalPenguna} />
      <AddAnggota />
      <Managementpengguna dataAnggota={dataAnggota.data} currentPage={dataAnggota.current_page} totalPage={dataAnggota.total_page} />
    </>
  );
}

export const dynamic = "force-dynamic";
