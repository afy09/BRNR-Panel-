import { Metadata } from "next";
import { fetchSummaryForum } from "@/app/api/managementforum/summaryforum/getSummaryForum";
import { DataSummaryForumProvider } from "@/app/context/summaryforum/store";
import { fetchDataForum } from "@/app/api/managementforum/dataforum/getDataForum";
import { fetchCategoryForum } from "@/app/api/managementforum/catgoryforum/getCategory";
import ChartForum from "@/components/Forum/chart-forum";
import ValidForum from "@/components/Forum/verif-forum";
import TableForum from "@/components/Forum/table-forum";
export const metadata: Metadata = {
  title: "Panel BRNR | Management Forum",
};

export default async function page({ searchParams }: { searchParams: { category?: string; page?: string; limit?: string; search?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const categoryId = searchParams.category ? parseInt(searchParams.category, 10) : undefined; // Konversi ke number
  const dataForum = await fetchDataForum({ categoryId, search, page, limit });
  const dataCategory = await fetchCategoryForum();
  const dataSummaryForum = await fetchSummaryForum();

  return (
    <>
      <DataSummaryForumProvider dataSummaryForum={dataSummaryForum}>
        <ChartForum />
      </DataSummaryForumProvider>
      <ValidForum />
      <TableForum dataForum={dataForum.data} current_page={dataForum.current_page} total_page={dataForum.total_page} dataCategory={dataCategory} />
    </>
  );
}

export const dynamic = "force-dynamic";
