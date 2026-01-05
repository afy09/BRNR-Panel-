import { Metadata } from "next";
import PageKomisi from "@/components/Ppob/komisi/index";
import { fetchDPWKomisi } from "@/app/api/ppob/ppob-koin-komisi/getDPWKomisi";
import TableKoinKomisiDPW from "@/components/Ppob/komisi/DPW-Komisi";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Komisi",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";
  const dataDPW = await fetchDPWKomisi({ page, limit, search });
  return (
    <>
      <div className="border rounded-lg">
        <PageKomisi />
        <TableKoinKomisiDPW dataDPW={dataDPW} />
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
