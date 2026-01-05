import axiosInstance from "@/libs/axiosInstance";
import { DataAturHargaProdukPpob } from "@/models/DataPpob";

export const fetchAturHargaProdukPpob = async (query: { page?: string; limit?: string; search?: string }): Promise<DataAturHargaProdukPpob> => {
  const params = new URLSearchParams();
  if (query.page) params.append("page", query.page);
  if (query.limit) params.append("limit", query.limit);
  if (query.search) params.append("search", query.search);
  const response = await axiosInstance.get(`/brnr/v-1/administrator/ppob/product-ppob/list?${params}`);
  console.log("API Response:", response.data);
  return response.data;
};
