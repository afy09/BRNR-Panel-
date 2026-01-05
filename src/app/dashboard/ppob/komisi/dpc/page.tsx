import { Metadata } from "next";
import PageKomisi from "@/components/Ppob/komisi/index";
import { fetchDPCKomisi } from "@/app/api/ppob/ppob-koin-komisi/getDPCKomisi";
import TableKoinKomisiDPC from "@/components/Ppob/komisi/DPC-Komisi";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Komisi",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";
  const dataDPC = await fetchDPCKomisi({ page, limit, search });
  return (
    <>
      <div className="border rounded-lg">
        <PageKomisi />
        <TableKoinKomisiDPC dataDPC={dataDPC} />
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
