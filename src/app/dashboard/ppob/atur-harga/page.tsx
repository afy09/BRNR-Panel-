import { Metadata } from "next";
import Page from "@/components/Ppob/atur-harga/index";

export const metadata: Metadata = {
  title: "Panel BRNR | PPOB",
};

export default async function AllData() {
  return (
    <>
      <Page />
    </>
  );
}

export const dynamic = "force-dynamic";
