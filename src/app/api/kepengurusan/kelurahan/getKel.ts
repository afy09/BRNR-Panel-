import axiosInstance from "@/libs/axiosInstance";
import { DataKelurahan } from "@/models/DataKepengurusan";

export const fetchDataListKelurahan = async (query: { page?: string; limit?: string; searchVillages?: string }): Promise<DataKelurahan> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.searchVillages) params.append("searchVillages", query.searchVillages);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/villages?${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
