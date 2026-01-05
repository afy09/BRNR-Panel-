import { Metadata } from "next";
import PageTansaksi from "../../../../components/Ppob/transaksi/page";
import { fetchPpobPulsa } from "@/app/api/ppob/getPulsaPpob";
import { fetchPpobPaketData } from "@/app/api/ppob/getDataPpob";
import { fetchPpobPaketPdam } from "@/app/api/ppob/getPdamPpob";
import { fetchPpobPln } from "@/app/api/ppob/getPlnPpob";
import { fetchPpobTelepon } from "@/app/api/ppob/getTelepon";
import { fetchPpobInternet } from "@/app/api/ppob/getInternetPpob";
import { fetchPpobBpjs } from "@/app/api/ppob/getBpjs";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB - Transaksi",
};

export default async function page({ searchParams }: { searchParams: { page?: string; limit?: string; search?: string } }) {
  const page = Number(searchParams.page);
  const limit = Number(searchParams.limit);
  const search = searchParams.search || "";
  const dataPulsa = await fetchPpobPulsa({ page, limit, search });
  const dataPaket = await fetchPpobPaketData({ page, limit, search });
  const dataPdam = await fetchPpobPaketPdam({ page, limit, search });
  const dataPln = await fetchPpobPln({ page, limit, search });
  const dataTelepon = await fetchPpobTelepon({ page, limit, search });
  const dataInternet = await fetchPpobInternet({ page, limit, search });
  const dataBpjs = await fetchPpobBpjs({ page, limit, search });
  return (
    <>
      <PageTansaksi
        dataPulsa={dataPulsa.data}
        current_page_pulsa={dataPulsa.current_page_pulsa}
        total_page_pulsa={dataPulsa.total_page_pulsa}
        dataPaket={dataPaket.data}
        current_page_data={dataPaket.current_page_data}
        total_page_data={dataPaket.total_page_data}
        dataPdam={dataPdam.data}
        current_page_pdam={dataPdam.current_page_pdam}
        total_page_pdam={dataPdam.total_page_pdam}
        dataPln={dataPln.data}
        current_page_pln={dataPln.current_page_pln}
        total_page_pln={dataPln.total_page_pln}
        dataTelepon={dataTelepon.data}
        current_page_telepon={dataTelepon.current_page_telepon}
        total_page_telepon={dataTelepon.total_page_telepon}
        dataInternet={dataInternet.data}
        current_page_internet_kabel={dataInternet.current_page_internet_kabel}
        total_page_internet_kabel={dataInternet.total_page_internet_kabel}
        dataBpjs={dataBpjs.data}
        current_page_bpjs={dataBpjs.current_page_bpjs}
        total_page_bpjs={dataBpjs.total_page_bpjs}
      />
    </>
  );
}

export const dynamic = "force-dynamic";
