import axiosInstance from "@/libs/axiosInstance";
import { AnggotaResponse } from "@/models/DataAnggota";

export const fetchAnggota = async (query: { page?: number; limit?: number; search?: string }): Promise<AnggotaResponse> => {
  const params = new URLSearchParams();

  if (query.page) params.append("page", query.page.toString());
  if (query.limit) params.append("limit", query.limit.toString());
  if (query.search) params.append("search", query.search);

  const response = await axiosInstance.get(`/brnr/v-1/administrator/user/list?${params.toString()}`);
  console.log("API Response:", response.data);
  return response.data;
};
