import { Metadata } from "next";
import Page from "@/components/Akun/page";
import { fetchRoleSidebar } from "@/app/api/Sidebar/getRoleSidebar";

export const metadata: Metadata = {
  title: "Panel BRNR | Akun",
};

export default async function AllData({ searchParams }: { searchParams: { page?: string; limit?: string } }) {
  const page = searchParams.page;
  const limit = searchParams.limit;
  const dataRoleSidebar = await fetchRoleSidebar({ page, limit });
  return (
    <>
      <Page />
    </>
  );
}

export const dynamic = "force-dynamic";
