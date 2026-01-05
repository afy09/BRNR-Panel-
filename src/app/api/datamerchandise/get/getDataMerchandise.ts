import axiosInstance from "@/libs/axiosInstance";
import { DataMerchandise } from "@/models/DataMerchandise";

export const fetchDataMerchandise = async (query: { page?: string; limit?: string; search?: string }): Promise<DataMerchandise> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/merchandise?${params.toString()}`);
  console.log(response.data.data);
  return response.data.data;
};
