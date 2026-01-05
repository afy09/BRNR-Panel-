"use client";

import { fetchSummaryPpob } from "@/app/api/ppob/ppob-summary/getSummaryPpob";
import { SummaryPpob } from "@/models/DataPpob";
import React, { createContext, useContext } from "react";

export default async function getSummaryPpob() {
  const dataSummaryPpob = await fetchSummaryPpob();
  return dataSummaryPpob;
}

const useSummaryPpobController = (dataSummaryPpob: SummaryPpob) => {
  return {
    dataSummaryPpob,
  };
};

const DataSummaryPpobContext = createContext<ReturnType<typeof useSummaryPpobController>>({
  dataSummaryPpob: {
    data: {
      total_keuntungan: {
        value: 0,
        persen: 0,
      },
      total_penghasilan: {
        value: 0,
        persen: 0,
      },
      pendapatanTransaksi: [
        // Pastikan ini array
        {
          nama: "",
          jumlah: 0,
          naik: {
            value: 0,
            persen: 0,
          },
        },
      ],
    },
  },
});

export const DataSummaryPpobProvider = ({ dataSummaryPpob, children }: { dataSummaryPpob: SummaryPpob; children: React.ReactNode }) => {
  return <DataSummaryPpobContext.Provider value={useSummaryPpobController(dataSummaryPpob)}>{children}</DataSummaryPpobContext.Provider>;
};

export const useSummaryPpob = () => useContext(DataSummaryPpobContext);
