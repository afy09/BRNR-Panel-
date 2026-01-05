import axiosInstance from "@/libs/axiosInstance";
import { PeriodeYear } from "@/models/DataKepengurusan";

export const fetchDataYearPeriode = async (): Promise<PeriodeYear[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-year-periodes?limit=50`);
  console.log(response.data.data);
  return response.data.data;
};
