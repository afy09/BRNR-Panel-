import { Metadata } from "next";
import DefaultLayout from "@/components/Layouts/DefaultLayout";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import Page from "@/components/Umum/page";

export const metadata: Metadata = {
  title: "Bisnis | Pengaturan Umum",
};

const AllData = () => {
  return (
    <>
      <Breadcrumb pageName="Pengaturan Umum" />
      <Page />
    </>
  );
};

export default AllData;
