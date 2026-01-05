import axiosInstance from "@/libs/axiosInstance";
import { DataAturHargaPaketData } from "@/models/DataPpob";

export const fetchAturHargaPaketData = async (query: { page?: string; limit?: string; search?: string }): Promise<DataAturHargaPaketData> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/ppob/data/list?${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
