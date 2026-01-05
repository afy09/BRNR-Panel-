import { Metadata } from "next";
import PageKomisi from "@/components/Ppob/komisi/index";
import { fetchPARKomisi } from "@/app/api/ppob/ppob-koin-komisi/getPARKomisi";
import TableKoinKomisiPAR from "@/components/Ppob/komisi/PAR-Komisi";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Komisi",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";
  const dataPAR = await fetchPARKomisi({ page, limit, search });
  return (
    <>
      <div className="border rounded-lg">
        <PageKomisi />
        <TableKoinKomisiPAR dataPAR={dataPAR} />
      </div>
    </>
  );
}

export const dynamic = "force-dynamic";
