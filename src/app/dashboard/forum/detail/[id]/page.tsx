import DetailApproveForum from "@/components/Forum/approveforum/detailapproveforum";
import { Metadata } from "next";
import { fetchDetailApproveForum } from "../../../../api/managementforum/detailapproveforum/getDetailApprove";
import { fetchKomenForum } from "@/app/api/managementforum/detailapproveforum/getComentForum";

export const metadata: Metadata = {
  title: "Panel BRNR | Management Pengguna",
};

export default async function DetailAnggota({ searchParams, params }: { params: { id: number }; searchParams: { commentPage?: string; limit?: string; search?: string } }) {
  const commentPage = searchParams.commentPage;
  const limit = searchParams.limit;
  const search = searchParams.search;
  const detailApproveForum = await fetchDetailApproveForum(params.id);
  const dataKomen = await fetchKomenForum(params.id, { search, commentPage, limit });
  return (
    <>
      <DetailApproveForum detailApproveForum={detailApproveForum} dataKomen={dataKomen?.komentar} currentPage={dataKomen?.commentPagination?.currentPage} totalPages={dataKomen?.commentPagination?.totalPages} />
    </>
  );
}

export const dynamic = "force-dynamic";
