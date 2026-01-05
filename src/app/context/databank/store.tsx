"use client";

import { DataBank } from "@/models/bank";
import React, { createContext, useContext } from "react";

const useBankController = (dataBank: DataBank[]) => {
  return {
    dataBank,
  };
};

const DataBankContext = createContext<ReturnType<typeof useBankController>>({
  dataBank: [],
});

export const DataBankProvider = ({ dataBank, children }: { dataBank: DataBank[]; children: React.ReactNode }) => {
  return <DataBankContext.Provider value={useBankController(dataBank)}>{children}</DataBankContext.Provider>;
};

export const useBank = () => useContext(DataBankContext);
