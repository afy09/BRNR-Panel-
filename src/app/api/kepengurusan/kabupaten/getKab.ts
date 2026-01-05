import axiosInstance from "@/libs/axiosInstance";
import { DataKabupaten } from "@/models/DataKepengurusan";

export const fetchDataListKabupaten = async (query: { page?: string; limit?: string; search?: string; searchCities?: string }): Promise<DataKabupaten> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.searchCities) params.append("searchCities", query.searchCities);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/cities?${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
