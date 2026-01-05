import { Metadata } from "next";
import PageKomisi from "@/components/Ppob/komisi/index";
import { fetchPACKomisi } from "@/app/api/ppob/ppob-koin-komisi/getPACKomisi";
import TableKoinKomisiPAC from "@/components/Ppob/komisi/PAC-Komisi";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Komisi",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";
  const dataPAC = await fetchPACKomisi({ page, limit, search });
  return (
    <>
      <div className="border rounded-lg">
        <PageKomisi />
        <TableKoinKomisiPAC dataPAC={dataPAC} />
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
