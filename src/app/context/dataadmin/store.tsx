"use client";

import { fetchAdmin } from "@/app/api/dataadmin/getAdmin";
import { DataAdmin } from "@/models/DataAdmin";
import React, { createContext, useContext } from "react";

export default async function getAdmin() {
  const dataAdmin = await fetchAdmin();
  return dataAdmin;
}

const useAdminController = (dataAdmin: DataAdmin) => {
  return {
    dataAdmin,
  };
};

const DataAdminContext = createContext<ReturnType<typeof useAdminController>>({
  dataAdmin: {
    id: 0,
    name: "",
    email: "",
    profile: "",
    role_id: 0,
    role: {
      id: 0,
      name: "",
    },
    status: true,
    kepengurusan: {
      tingkat_kepengurusan_id: 0,
      name: "",
    },
    userId: 0,
  },
});

export const DataAdminProvider = ({ dataAdmin, children }: { dataAdmin: DataAdmin; children: React.ReactNode }) => {
  return <DataAdminContext.Provider value={useAdminController(dataAdmin)}>{children}</DataAdminContext.Provider>;
};

export const useAdmin = () => useContext(DataAdminContext);
