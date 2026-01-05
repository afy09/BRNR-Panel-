"use client";

import { fetchSummaryForum } from "@/app/api/managementforum/summaryforum/getSummaryForum";
import { SummaryForum } from "@/models/managementforum";
import React, { createContext, useContext } from "react";

export default async function getSummaryForum() {
  const dataSummaryForum = await fetchSummaryForum();
  return dataSummaryForum;
}

const useSummaryForumController = (dataSummaryForum: SummaryForum) => {
  return {
    dataSummaryForum,
  };
};

const DataSummaryForumContext = createContext<ReturnType<typeof useSummaryForumController>>({
  dataSummaryForum: {
    totalForum: 0,
    forumAktif: 0,
    forumNonAktif: 0,
    menungguPersetujuan: 0,
  },
});

export const DataSummaryForumProvider = ({ dataSummaryForum, children }: { dataSummaryForum: SummaryForum; children: React.ReactNode }) => {
  return <DataSummaryForumContext.Provider value={useSummaryForumController(dataSummaryForum)}>{children}</DataSummaryForumContext.Provider>;
};

export const useSummaryForum = () => useContext(DataSummaryForumContext);
