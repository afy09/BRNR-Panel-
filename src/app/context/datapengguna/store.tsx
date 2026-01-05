"use client";

import { fetchStatsPengguna } from "@/app/api/datapengguna/dataStatsPengguna/get/getStatsPengguna";
import { DataTotalPengguna } from "@/models/DataStatsPengguna";
import React, { createContext, useContext } from "react";

export default async function getStatsUser() {
  const dataStatsPengguna = await fetchStatsPengguna();
  return dataStatsPengguna;
}

const useStatsPenggunaController = (dataStatsPengguna: DataTotalPengguna) => {
  return {
    dataStatsPengguna,
  };
};

const DataStatsContext = createContext<ReturnType<typeof useStatsPenggunaController>>({
  dataStatsPengguna: {
    Total_user_terverifikasi: 0,
    Total_user_belum_terverifikasi: 0,
    Total_user_ditangguhkan: 0,
    Total_user_diblokir: 0,
    total_registered_users_today: 0,
    total_users: 0,
    percentages: {
      user_terverifikasi: {
        percentage: "",
        status: "",
      },
      user_belum_Diverifikasi: {
        percentage: "",
        status: "",
      },
      new_user_registered: {
        percentage: "",
        status: "",
      },
    },
  },
});

export const DataStatsProvider = ({ dataStatsPengguna, children }: { dataStatsPengguna: DataTotalPengguna; children: React.ReactNode }) => {
  return <DataStatsContext.Provider value={useStatsPenggunaController(dataStatsPengguna)}>{children}</DataStatsContext.Provider>;
};

export const useProfile = () => useContext(DataStatsContext);
