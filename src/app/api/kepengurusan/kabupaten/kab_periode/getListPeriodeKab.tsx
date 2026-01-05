import axiosInstance from "@/libs/axiosInstance";
import { ListPeriode } from "@/models/DataKepengurusan";

export const fetchListPeriodeKabupaten = async (): Promise<ListPeriode[]> => {
  const response = await axiosInstance.get(`/brnr/v-1/administrator/list-periodes?tingkat_kepengurusan_id=4`);
  console.log(response.data.data);
  return response.data.data;
};
