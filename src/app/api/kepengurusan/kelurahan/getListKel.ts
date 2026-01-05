import axiosInstance from "@/libs/axiosInstance";
import { DataDetailKel } from "@/models/DataKepengurusan";

export const fetchDataListKel = async (query: { searchVillages?: string }): Promise<DataDetailKel[]> => {
  const params = new URLSearchParams();
  if (query.searchVillages) params.append("searchVillages", query.searchVillages);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/villages?${params}`);
  console.log(response.data.data);
  return response.data.data;
};
