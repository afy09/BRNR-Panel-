import { Metadata } from "next";
import PageKomisi from "@/components/Ppob/komisi/DPP-Komisi";
import { fetchDPPKomisi } from "@/app/api/ppob/ppob-koin-komisi/getDPPkoin";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Komisi",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";
  const dataDPP = await fetchDPPKomisi({ page, limit, search });
  return (
    <>
      <PageKomisi dataDPP={dataDPP} />
    </>
  );
}

export const dynamic = "force-dynamic";
