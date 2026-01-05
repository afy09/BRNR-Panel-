import { Metadata } from "next";
import PageGrafik from "../../../../components/Ppob/grafik/page";
import { DataSummaryPpobProvider } from "@/app/context/summaryppob/store";
import { fetchSummaryPpob } from "@/app/api/ppob/ppob-summary/getSummaryPpob";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Grafik",
};

export default async function page() {
  const dataSummaryPpob = await fetchSummaryPpob();
  return (
    <>
      <DataSummaryPpobProvider dataSummaryPpob={dataSummaryPpob}>
        <PageGrafik dataSummaryPpob={dataSummaryPpob} />
      </DataSummaryPpobProvider>
    </>
  );
}

export const dynamic = "force-dynamic";
