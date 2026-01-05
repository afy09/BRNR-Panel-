import axiosInstance from "@/libs/axiosInstance";
import { DataKecamatan } from "@/models/DataKepengurusan";

export const fetchDataListKecamatan = async (query: { page?: string; limit?: string; searchDistricts?: string }): Promise<DataKecamatan> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.searchDistricts) params.append("searchDistricts", query.searchDistricts);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/districts?${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
