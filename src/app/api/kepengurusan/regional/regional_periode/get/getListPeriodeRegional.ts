import axiosInstance from "@/libs/axiosInstance";
import { ListPeriode } from "@/models/DataKepengurusan";

export const fetchListPeriodeRegional = async (): Promise<ListPeriode[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-periodes?tingkat_kepengurusan_id=2`);
  console.log(response.data.data);
  return response.data.data;
};
